# Inventory integrity

Store settings (Control de inventario / Inventory control) are independent,
server-persisted, and off by default. Settings changes require connectivity;
offline devices use their last synchronized configuration. A device without
cached configuration must connect once before finalizing stock transactions.

Stock checked timestamps are separate from Master Review's product review
metadata. Manual product creation, counted adjustments (including unchanged
counts), Master Review stock confirmation, and explicitly verified intake/sale
counts update the timestamp. Imported and existing products begin unknown.
Unverified intakes, ordinary sales, returns and transfers do not imply a
physical check. Rebuilds preserve the timestamp.

The startup migration adds two store flags and nullable product count metadata.
GET/PUT /inventory-settings derive ownership exclusively from the authenticated
store. Sale and intake tickets accept an optional stock_counts array containing
product_id, expected_stock (before the transaction), and counted_total (before
sale or after intake). The server validates all counts against locked product
rows and applies stock-only adjustment events inside the ticket transaction.
Existing ticket idempotency keys protect the combined operations from retries.
Purchase quantities, sale quantities, prices and cash accounting are unchanged.

Offline sales and intakes persist the ticket and optimistic inventory together
in IndexedDB. Stock events synchronize in order within the authenticated
store. A stock conflict pauses later stock events; the sync status view lets
the operator reconcile the original historical count and retry the same
ticket. A count reconstructed later must represent stock at the original
transaction, not today's physical count after subsequent movements.

## Verification checklist for deployment preview

- Check OFF/OFF behavior, then each setting independently, in two devices.
- On phone and desktop, verify the timestamp fits both search and Quick Items.
- Test stock 3, sale 5: cancel, correct ticket, then separately confirm count 7
  and sell 5. Confirm stock 2, one adjustment and one sale.
- Test ordinary and combo lines consuming the same product; exact zero is legal.
- Intake 20 with prior stock 12, count 30: purchase remains 20, adjustment -2.
  Also confirm the expected total 32 with no numerical change.
- Test unchanged manual count; check imported and existing unknown timestamps.
- Disconnect after initial sync, record verified sale and intake, reconnect.
  Retry an accepted event; check no duplicate stock/cash/sale records.
- Change stock on a second device while the first is offline; verify the
  first device's queued ticket remains available for conflict resolution.
- Check pending sales continue appearing in preliminary sales history/analysis.
- Check no settings, product counts, or queued events cross store boundaries.

Automated unit tests cover the verification rules, count event parameters,
combo aggregation, timestamps, default flags and local count validation.
Live PostgreSQL and real device preview remain deployment validation steps.
