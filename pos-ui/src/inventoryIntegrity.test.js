import test from "node:test";
import assert from "node:assert/strict";
import { buildVerificationItems, prepareStockCounts, applyVerifiedCount,
  assertLocalCounts, inventoryConflict } from "./inventoryIntegrity.js";

const products = [
  {product_id: 1, name: "Cord", stock: 3, tracks_stock: 1, last_stock_verified_at: "old"},
  {product_id: 2, name: "Service", stock: 0, tracks_stock: 0},
  {product_id: 3, name: "Bundle", stock: 0, tracks_stock: 0}
];
const ticket = [
  {product_id: 1, quantity: 1},
  {product_id: 3, quantity: 2, combo_version: 1,
    combo_components: [
      {product_id: 1, quantity_per_combo: 2, tracks_stock: true},
      {product_id: 2, quantity_per_combo: 1, tracks_stock: false}
    ]}
];

test("aggregate ordinary and combo items; ignore untracked services", () => {
  const rows = buildVerificationItems(products, ticket, "sale");
  assert.equal(rows.length, 1);
  assert.equal(rows[0].quantity, 5);
  assert.equal(rows[0].stock, 3);
  assert.deepEqual(buildVerificationItems(products, [{product_id:1, quantity:3}], "sale"), []);
});
test("missing catalog and invalid counts fail closed", () => {
  assert.throws(() => buildVerificationItems([], ticket, "sale"));
  const rows = buildVerificationItems(products, ticket, "sale");
  for (const value of ["", "4", "-1", "5.5", "Infinity"]) {
    assert.throws(() => prepareStockCounts(rows, {1:value}, "sale"));
  }
  assert.deepEqual(prepareStockCounts(rows, {1:"5"}, "sale"),
    [{product_id:1, expected_stock:3, counted_total:5}]);
});
test("counted intake totals and sales preserve original movement quantity", () => {
  const intake = [{product_id:1, quantity:20}, {product_id:2, quantity:1}];
  const counts = prepareStockCounts(buildVerificationItems(products, intake, "intake"), {1:"21"}, "intake");
  assert.equal(counts.length, 1);
  assert.equal(applyVerifiedCount(products[0], 20, counts[0], "intake", "new").stock, 21);
  const sale = applyVerifiedCount(products[0], 5, {counted_total:7}, "sale", "new");
  assert.equal(sale.stock, 2);
  assert.equal(sale.last_stock_verified_at, "new");
  assert.equal(applyVerifiedCount(products[0], 1, null, "sale", "new").last_stock_verified_at, "old");
  assert.equal(applyVerifiedCount(products[0], 1, null, "intake", "new").last_stock_verified_at, "old");
  assert.equal(products[0].stock, 3, "preview and cancel never mutate stock");
});
test("stale local counts and absent mandatory counts are rejected", () => {
  const counts = [{product_id:1, expected_stock:3, counted_total:5}];
  assert.doesNotThrow(() => assertLocalCounts(products, ticket, counts, "sale", true));
  assert.throws(() => assertLocalCounts([{...products[0], stock:2}, ...products.slice(1)], ticket, counts, "sale", true));
  assert.throws(() => assertLocalCounts(products, ticket, [], "sale", true));
});
test("only structured inventory verification responses become review conflicts", () => {
  const detail = {code:"INVENTORY_VERIFICATION_REQUIRED", mode:"sale", items:[]};
  assert.equal(inventoryConflict({response:{status:409, data:{detail}}}), detail);
  assert.equal(inventoryConflict({response:{status:400, data:{detail}}}), null);
});
