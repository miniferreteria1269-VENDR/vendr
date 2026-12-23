import Dexie from "dexie";

export const offlineDb =
  new Dexie("vendr_offline");

offlineDb.version(1).stores({
  pendingSales:
    "client_event_id, store_id, status, created_at"
});

offlineDb.version(2).stores({
  pendingSales:
    "client_event_id, store_id, status, created_at",

  products:
    "[store_id+product_id], store_id, product_id, name, is_active"
});

offlineDb.version(3).stores({
  // Keep the old queue temporarily for safe migration.
  pendingSales:
    "client_event_id, store_id, status, created_at",

  pendingEvents:
    "client_event_id, event_type, store_id, status, created_at",

  products:
    "[store_id+product_id], store_id, product_id, name, is_active"
});

offlineDb.version(4).stores({
  pendingSales:
    "client_event_id, store_id, status, created_at",

  pendingEvents:
    "client_event_id, event_type, store_id, status, created_at",

  products:
    "[store_id+product_id], store_id, product_id, name, is_active",

  cashBalances:
    "store_id, updated_at"
});

offlineDb.version(5).stores({
  pendingSales:
    "client_event_id, store_id, status, created_at",

  pendingEvents:
    "client_event_id, event_type, store_id, status, created_at",

  products:
    "[store_id+product_id], store_id, product_id, name, is_active",

  cashBalances:
    "store_id, updated_at",

  strongboxBalances:
    "store_id, updated_at"
});

offlineDb.version(6).stores({
  pendingSales:
    "client_event_id, store_id, status, created_at",

  pendingEvents:
    "client_event_id, event_type, store_id, status, created_at",

  products:
    "[store_id+product_id], store_id, product_id, name, is_active",

  cashBalances:
    "store_id, updated_at",

  strongboxBalances:
    "store_id, updated_at",

  productCombos:
    "[store_id+product_id], store_id, product_id, active"
});

offlineDb.version(7).stores({
  pendingSales:
    "client_event_id, store_id, status, created_at",

  pendingEvents:
    "client_event_id, event_type, store_id, status, created_at",

  products:
    "[store_id+product_id], store_id, product_id, name, is_active",

  cashBalances:
    "store_id, updated_at",

  strongboxBalances:
    "store_id, updated_at",

  productCombos:
    "[store_id+product_id], store_id, product_id, active",

  offlineSessions:
    "email, store_id, verified_at",

  reportCaches:
    "[store_id+cache_key], store_id, kind, cached_at"
});

offlineDb.version(8).stores({
  pendingSales:
    "client_event_id, store_id, status, created_at",

  pendingEvents:
    "client_event_id, event_type, store_id, status, created_at",

  products:
    "[store_id+product_id], store_id, product_id, name, is_active",

  cashBalances:
    "store_id, updated_at",

  strongboxBalances:
    "store_id, updated_at",

  productCombos:
    "[store_id+product_id], store_id, product_id, active",

  offlineSessions:
    "email, store_id, verified_at",

  reportCaches:
    "[store_id+cache_key], store_id, kind, cached_at",

  salesLedgerEvents:
    "[store_id+ledger_key], store_id, ledger_key, event_id, event_type, occurred_at, ticket_id, ticket_client_event_id, status",

  salesLedgerSync:
    "store_id, last_event_id, updated_at"
});
