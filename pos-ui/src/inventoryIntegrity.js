import { getSaleStockMovements } from "./comboSales.js";

export const defaultInventorySettings = {
  block_negative_stock: false,
  verify_intakes: false
};

export const stockTracked = flag =>
  flag === true || flag === 1 || flag === "1" || flag === "true";

export const isStockEvent = event =>
  ["sale", "return", "intake", "stock_adjustment", "transfer_dispatch"].includes(event.event_type);

export const inventoryConflict = error => {
  const detail = error?.response?.data?.detail;
  return error?.response?.status === 409 &&
    detail?.code === "INVENTORY_VERIFICATION_REQUIRED" ? detail : null;
};

// Use the complete cached catalog, never a filtered search or stale Quick Items.
export function buildVerificationItems(products, items, mode) {
  const catalog = new Map(products.map(p => [Number(p.product_id), p]));
  const quantities = new Map();
  const movements = mode === "sale" ? getSaleStockMovements(items, true) : items;
  for (const movement of movements) {
    const id = Number(movement.product_id);
    const quantity = Number(movement.quantity);
    if (!catalog.has(id) || !Number.isSafeInteger(quantity) || quantity <= 0) {
      throw new Error("Missing product or invalid stock quantity");
    }
    quantities.set(id, (quantities.get(id) || 0) + quantity);
  }
  return [...quantities].flatMap(([id, quantity]) => {
    const product = catalog.get(id);
    const stock = Number(product.stock || 0);
    if (!stockTracked(product.tracks_stock) ||
        (mode === "sale" && stock >= quantity)) return [];
    return [{
      product_id: id, name: product.name, stock, quantity,
      last_stock_verified_at: product.last_stock_verified_at
    }];
  });
}

export function prepareStockCounts(rows, values, mode) {
  return rows.map(row => {
    const raw = String(values[row.product_id] ?? "").trim();
    const countedTotal = Number(raw);
    if (!raw || !Number.isSafeInteger(countedTotal) || countedTotal < 0 ||
        (mode === "sale" && countedTotal < row.quantity)) {
      throw new Error("Invalid physical count");
    }
    return { product_id: row.product_id, expected_stock: row.stock, counted_total: countedTotal };
  });
}

export function applyVerifiedCount(product, movementQuantity, count, mode, timestamp) {
  if (!stockTracked(product.tracks_stock)) return product;
  const stock = mode === "sale"
    ? (count ? count.counted_total : Number(product.stock || 0)) - movementQuantity
    : count ? count.counted_total : Number(product.stock || 0) + movementQuantity;
  return {
    ...product, stock,
    ...(count ? {last_stock_verified_at: timestamp} : {})
  };
}

export function assertLocalCounts(products, items, counts, mode, required) {
  const rows = buildVerificationItems(products, items, mode);
  const requiredIds = required ? rows.map(row => row.product_id) : [];
  const catalog = new Map(products.map(product => [Number(product.product_id), product]));
  const byId = new Map(counts.map(count => [Number(count.product_id), count]));
  if (requiredIds.some(id => !byId.has(id)) ||
      counts.some(count => {
        const product = catalog.get(Number(count.product_id));
        return !product || !stockTracked(product.tracks_stock) ||
          Number(product.stock || 0) !== count.expected_stock;
      })) {
    const error = new Error("Stock changed locally while verifying ticket");
    error.code = "LOCAL_STOCK_CHANGED";
    throw error;
  }
}
