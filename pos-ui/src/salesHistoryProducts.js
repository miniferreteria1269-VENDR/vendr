// Sales History is a view of sale transactions, not a net-sales report.
// Aggregate the same sale facts used by the ticket list, including queued
// sales and combos as sale items (never their inventory components).
const roundMoney = value => Math.round((value + Number.EPSILON) * 100) / 100;
const finiteNumber = value => Number.isFinite(Number(value)) ? Number(value) : 0;

export function summarizeHistoryProducts(events) {
  const groups = new Map();

  for (const event of events) {
    if (event.event_type !== "sale") continue;
    const key = String(event.product_id);
    const quantity = finiteNumber(event.quantity);
    const revenue = quantity * finiteNumber(event.price);
    const profit = quantity * (finiteNumber(event.price) - finiteNumber(event.cost));
    const timestamp = Date.parse(event.occurred_at) || 0;
    const row = groups.get(key) || {
      product_id: event.product_id,
      name: event.name || "—",
      units: 0,
      revenue: 0,
      profit: 0,
      nameTimestamp: -Infinity,
      nameEventId: -Infinity
    };
    // Renames must not split a single product into multiple rows.
    // Use the latest recorded sale-time name within the selected period.
    const eventId = Number(event.event_id ?? Number.MAX_SAFE_INTEGER);
    if (event.name && (timestamp > row.nameTimestamp ||
        (timestamp === row.nameTimestamp && eventId >= row.nameEventId))) {
      row.name = event.name;
      row.nameTimestamp = timestamp;
      row.nameEventId = eventId;
    }
    row.units += quantity;
    row.revenue += revenue;
    row.profit += profit;
    groups.set(key, row);
  }

  return [...groups.values()].map(row => ({
    product_id: row.product_id,
    name: row.name,
    units: row.units,
    revenue: roundMoney(row.revenue),
    profit: roundMoney(row.profit)
  }));
}

export function sortHistoryProducts(rows, lang) {
  const collator = new Intl.Collator(lang === "es" ? "es-SV" : "en-US", {
    sensitivity: "base",
    numeric: true
  });
  return [...rows].sort((a, b) =>
    collator.compare(a.name, b.name) || Number(a.product_id) - Number(b.product_id)
  );
}
