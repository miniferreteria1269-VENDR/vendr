import test from "node:test";
import assert from "node:assert/strict";
import { summarizeHistoryProducts, sortHistoryProducts } from "./salesHistoryProducts.js";

const sale = (overrides = {}) => ({
  event_type: "sale",
  product_id: 1,
  name: "Hammer",
  quantity: 2,
  price: 5,
  cost: 3,
  occurred_at: "2026-10-01T12:00:00Z",
  ...overrides
});

test("groups by product ID using sale-time prices and costs, including renamed items", () => {
  const rows = summarizeHistoryProducts([
    sale({ occurred_at: "2026-10-03T12:00:00Z", name: "New hammer", quantity: 1, price: 4.5, cost: 3.5 }),
    sale({ product_id: 2, name: "Hammer", quantity: 0.5, price: 7, cost: 3 }),
    sale(),
    sale({ product_id: "1", quantity: 3, price: 4, cost: 5, status: "pending" })
  ]);
  assert.deepEqual(rows, [
    { product_id: 1, name: "New hammer", units: 6, revenue: 26.5, profit: 2 },
    { product_id: 2, name: "Hammer", units: 0.5, revenue: 3.5, profit: 2 }
  ]);
});

test("includes combo sale lines once, not inventory components, and excludes returns", () => {
  const rows = summarizeHistoryProducts([
    sale({ product_id: 5, name: "Combo", quantity: 2, price: 15, cost: 11,
      combo_components: [{ product_id: 1, quantity: 2 }] }),
    sale({ event_type: "return", product_id: 5, quantity: 1, price: 15 }),
    sale({ event_type: "intake" })
  ]);
  assert.deepEqual(rows, [{ product_id: 5, name: "Combo", units: 2, revenue: 30, profit: 8 }]);
});

test("rounds money only after grouping and preserves negative gross profit", () => {
  assert.deepEqual(summarizeHistoryProducts([
    sale({ quantity: 1, price: 0.333, cost: 0.5 }),
    sale({ quantity: 1, price: 0.333, cost: 0.5 }),
    sale({ quantity: 1, price: 0.333, cost: 0.5 })
  ]), [{ product_id: 1, name: "Hammer", units: 3, revenue: 1, profit: -0.5 }]);
  assert.deepEqual(summarizeHistoryProducts([]), []);
});

test("sorts alphabetically, ignoring case and accents, without changing original rows", () => {
  const rows = [
    { product_id: 4, name: "Zinc" },
    { product_id: 3, name: "árbol 10" },
    { product_id: 2, name: "Árbol 2" },
    { product_id: 1, name: "aceite" },
    { product_id: 5, name: "ÁRBOL 2" }
  ];
  for (const lang of ["es", "en"]) {
    assert.deepEqual(sortHistoryProducts(rows, lang).map(row => row.product_id), [1, 2, 5, 3, 4]);
  }
  assert.equal(rows[0].product_id, 4);
});
