"""Store-level inventory rules shared by ticket and count workflows."""
from datetime import datetime, timezone
from typing import List

from fastapi import HTTPException
from pydantic import BaseModel, Field


class InventorySettings(BaseModel):
    block_negative_stock: bool = False
    verify_intakes: bool = False


class StockCount(BaseModel):
    product_id: int
    expected_stock: int
    counted_total: int = Field(ge=0)


def load_inventory_settings(cursor, store_id):
    cursor.execute(
        """SELECT block_negative_stock, verify_intakes
           FROM stores WHERE store_id = %s FOR SHARE""",
        (store_id,),
    )
    row = cursor.fetchone()
    if not row:
        raise HTTPException(404, "Store not found")
    return InventorySettings(block_negative_stock=row[0], verify_intakes=row[1])


def verification_items(movements, mode):
    """Return the locked stock snapshot used for validation and UI recovery."""
    return [
        {
            "product_id": product_id,
            "name": movement["name"],
            "stock": int(movement["previous_stock"]),
            "quantity": int(movement["quantity"]),
        }
        for product_id, movement in movements.items()
        if mode == "intake" or movement["previous_stock"] < movement["quantity"]
    ]


def validate_counts(movements, counts: List[StockCount], mode, required):
    """Validate the complete batch before any count or stock change is applied."""
    by_id = {count.product_id: count for count in counts}
    if len(by_id) != len(counts) or not set(by_id).issubset(movements):
        raise HTTPException(400, "Invalid or duplicate stock count")
    items = verification_items(movements, mode)
    required_ids = {item["product_id"] for item in items} if required else set()
    invalid = not required_ids.issubset(by_id)
    for product_id, count in by_id.items():
        movement = movements[product_id]
        if count.expected_stock != movement["previous_stock"]:
            invalid = True
        if mode == "sale" and count.counted_total < movement["quantity"]:
            invalid = True
    if invalid:
        # Include every required or submitted count so the cashier can recount
        # even when another device changed a formerly sufficient product.
        recovery = verification_items(
            {pid: m for pid, m in movements.items()
             if pid in required_ids or pid in by_id}, "intake"
        )
        raise HTTPException(409, detail={
            "code": "INVENTORY_VERIFICATION_REQUIRED",
            "mode": mode,
            "message": "Stock verification required. Review current stock before retrying.",
            "items": recovery,
        })
    return by_id


def verification_time(client_created_at=None):
    """Record the occurrence time, never a future device timestamp."""
    now = datetime.now(timezone.utc)
    if client_created_at:
        try:
            parsed = datetime.fromisoformat(client_created_at.replace("Z", "+00:00"))
            if parsed.tzinfo is not None:
                return min(parsed, now)
        except (ValueError, TypeError, AttributeError):
            pass
    return now


def mark_stock_verified(cursor, store_id, product_id, user_id, occurred_at):
    cursor.execute(
        """UPDATE products SET last_stock_verified_at = %s,
               last_stock_verified_by = %s
           WHERE store_id = %s AND product_id = %s AND tracks_stock = 1
             AND (last_stock_verified_at IS NULL OR last_stock_verified_at <= %s)""",
        (occurred_at, user_id, store_id, product_id, occurred_at),
    )


def record_ticket_count(cursor, ticket, product_id, count, before, user_id, mode):
    """Apply a counted total as its own inventory event, inside the ticket transaction."""
    delta = count.counted_total - before
    occurred_at = verification_time(ticket.client_created_at)
    cursor.execute(
        """INSERT INTO events (
               store_id, event_type, product_id, product_name_at_time,
               quantity, cost_at_time, price_at_time, event_datetime, note,
               client_event_id, device_id, client_created_at
           )
           SELECT store_id, %s, product_id, name, %s, cost, price, %s, %s,
                  %s, %s, %s
           FROM products WHERE store_id = %s AND product_id = %s""",
        (
            "stock_adjustment_positive" if delta >= 0 else "stock_adjustment_negative",
            abs(delta), occurred_at.isoformat(),
            f"{mode} verification | User: {user_id} | Stock count: {before} -> {count.counted_total} | Adjustment: {delta:+d}",
            f"{ticket.client_event_id}:stock_count:{product_id}" if ticket.client_event_id else None,
            ticket.device_id, ticket.client_created_at, ticket.store_id, product_id,
        ),
    )
    cursor.execute(
        """UPDATE products SET stock = %s
           WHERE store_id = %s AND product_id = %s AND tracks_stock = 1""",
        (count.counted_total, ticket.store_id, product_id),
    )
    mark_stock_verified(cursor, ticket.store_id, product_id, user_id, occurred_at)
