import unittest
from datetime import datetime, timezone
from types import SimpleNamespace
from unittest.mock import Mock

from fastapi import HTTPException
from pydantic import ValidationError

from pos_backend.inventory_integrity import (
    InventorySettings, StockCount, validate_counts, record_ticket_count,
    mark_stock_verified, verification_time,
)


def movement(stock, quantity):
    return {"name": "Product", "previous_stock": stock, "quantity": quantity}


class InventoryIntegrityTests(unittest.TestCase):
    def test_defaults_preserve_legacy_workflow(self):
        self.assertFalse(InventorySettings().block_negative_stock)
        self.assertFalse(InventorySettings().verify_intakes)
        self.assertEqual(validate_counts({1: movement(2, 8)}, [], "sale", False), {})

    def test_exact_zero_sale_allowed(self):
        self.assertEqual(validate_counts({1: movement(5, 5)}, [], "sale", True), {})

    def test_aggregate_combo_shortage_rejected(self):
        with self.assertRaises(HTTPException) as failure:
            validate_counts({1: movement(3, 5)}, [], "sale", True)
        self.assertEqual(failure.exception.status_code, 409)
        self.assertEqual(failure.exception.detail["items"][0]["quantity"], 5)

    def test_count_must_cover_sale_and_match_snapshot(self):
        for count in (StockCount(product_id=1, expected_stock=2, counted_total=10),
                      StockCount(product_id=1, expected_stock=3, counted_total=4)):
            with self.assertRaises(HTTPException):
                validate_counts({1: movement(3, 5)}, [count], "sale", True)
        count = StockCount(product_id=1, expected_stock=3, counted_total=5)
        self.assertEqual(validate_counts({1: movement(3, 5)}, [count], "sale", True), {1: count})

    def test_all_intake_counts_required(self):
        movements = {1: movement(12, 20), 2: movement(0, 2)}
        with self.assertRaises(HTTPException):
            validate_counts(movements, [StockCount(product_id=1, expected_stock=12, counted_total=30)], "intake", True)
        counts = [StockCount(product_id=1, expected_stock=12, counted_total=30),
                  StockCount(product_id=2, expected_stock=0, counted_total=2)]
        self.assertEqual(len(validate_counts(movements, counts, "intake", True)), 2)

    def test_duplicate_foreign_and_negative_counts_rejected(self):
        count = StockCount(product_id=1, expected_stock=0, counted_total=0)
        for counts in ([count, count], [StockCount(product_id=99, expected_stock=0, counted_total=0)]):
            with self.assertRaises(HTTPException):
                validate_counts({1: movement(0, 1)}, counts, "intake", True)
        with self.assertRaises(ValidationError):
            StockCount(product_id=1, expected_stock=0, counted_total=-1)

    def test_intake_difference_is_separate_event_and_zero_count_is_logged(self):
        ticket = SimpleNamespace(store_id=16, client_event_id="ticket", device_id="device",
                                 client_created_at="2026-01-01T12:00:00Z")
        for counted, event_type, delta in [(30, "stock_adjustment_negative", 2),
                                           (32, "stock_adjustment_positive", 0)]:
            cursor = Mock()
            record_ticket_count(cursor, ticket, 1,
                                StockCount(product_id=1, expected_stock=12, counted_total=counted),
                                32, 9, "intake")
            insert, update, stamp = cursor.execute.call_args_list
            self.assertEqual(insert.args[1][0:2], (event_type, delta))
            self.assertIn("User: 9", insert.args[1][3])
            self.assertEqual(insert.args[1][4], "ticket:stock_count:1")
            self.assertEqual(update.args[1], (counted, 16, 1))
            self.assertEqual(stamp.args[1][1:4], (9, 16, 1))

    def test_verification_time_and_monotonic_update(self):
        past = datetime(2026, 1, 1, tzinfo=timezone.utc)
        self.assertEqual(verification_time(past.isoformat()), past)
        self.assertLessEqual(verification_time("2999-01-01T00:00:00Z"), datetime.now(timezone.utc))
        cursor = Mock()
        mark_stock_verified(cursor, 16, 1, 9, past)
        self.assertIn("last_stock_verified_at <= %s", cursor.execute.call_args.args[0])


if __name__ == "__main__":
    unittest.main()
