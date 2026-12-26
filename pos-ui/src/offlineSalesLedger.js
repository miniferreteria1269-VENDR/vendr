import apiClient from "./apiClient.js";
import { offlineDb } from "./offlineDb.js";
import { summarizeHistoryProducts } from "./salesHistoryProducts.js";

const BUSINESS_TIME_ZONE =
  "America/El_Salvador";

const syncPromises = new Map();

const finiteNumber = (value, fallback = 0) =>
  Number.isFinite(Number(value))
    ? Number(value)
    : fallback;

const roundMoney = value =>
  Math.round((finiteNumber(value) + Number.EPSILON) * 100) / 100;

const validDateValue = value => {
  if (!value) return null;

  const parsed = new Date(value);

  return Number.isNaN(parsed.getTime())
    ? null
    : parsed.toISOString();
};

const effectiveOccurredAt = event =>
  validDateValue(event.client_created_at) ||
  validDateValue(event.event_datetime) ||
  new Date().toISOString();

const businessDate = value => {
  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) {
    return "";
  }

  const parts = new Intl.DateTimeFormat(
    "en-US",
    {
      timeZone: BUSINESS_TIME_ZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }
  ).formatToParts(parsed);

  const values = Object.fromEntries(
    parts.map(part => [part.type, part.value])
  );

  return `${values.year}-${values.month}-${values.day}`;
};

const inclusiveDayCount = (startDate, endDate) => {
  const start = new Date(`${startDate}T00:00:00Z`);
  const end = new Date(`${endDate}T00:00:00Z`);

  return Math.max(
    Math.round((end - start) / 86400000) + 1,
    1
  );
};

const normalizeServerEvent = (storeId, event) => ({
  store_id: Number(storeId),
  ledger_key: `server:${event.event_id}`,
  event_id: Number(event.event_id),
  event_type: event.event_type,
  product_id: event.product_id,
  name: event.name || "—",
  quantity: finiteNumber(event.quantity),
  cost: finiteNumber(event.cost),
  price: finiteNumber(event.price),
  occurred_at: effectiveOccurredAt(event),
  server_datetime: event.event_datetime,
  ticket_id: event.ticket_id,
  store_ticket_number: event.store_ticket_number,
  client_id: event.client_id,
  client_name_at_time:
    event.client_name_at_time || null,
  client_event_id: event.client_event_id || null,
  ticket_client_event_id:
    event.ticket_client_event_id || null,
  original_sale_ticket_id:
    event.original_sale_ticket_id || null,
  original_sale_event_id:
    event.original_sale_event_id || null,
  is_credit: Boolean(event.is_credit),
  combo_components: event.combo_components || [],
  status: "synced"
});

const removePromotedLocalEvents = async (
  storeId,
  ticketClientEventIds
) => {
  if (ticketClientEventIds.size === 0) {
    return;
  }

  const localRows =
    await offlineDb.salesLedgerEvents
      .where("store_id")
      .equals(Number(storeId))
      .filter(row =>
        row.status === "accepted-local" &&
        ticketClientEventIds.has(
          row.ticket_client_event_id
        )
      )
      .toArray();

  if (localRows.length === 0) {
    return;
  }

  await offlineDb.salesLedgerEvents.bulkDelete(
    localRows.map(row => [
      Number(storeId),
      row.ledger_key
    ])
  );
};

const performLedgerSync = async storeId => {
  const numericStoreId = Number(storeId);
  const syncState =
    await offlineDb.salesLedgerSync.get(
      numericStoreId
    );
  let afterEventId = Number(
    syncState?.last_event_id || 0
  );
  let hasMore = true;
  let imported = 0;

  while (hasMore) {
    const response = await apiClient.get(
      "/offline-sales-ledger",
      {
        params: {
          store_id: numericStoreId,
          after_event_id: afterEventId,
          page_size: 500
        }
      }
    );

    const events = Array.isArray(
      response.data?.events
    )
      ? response.data.events
      : [];
    const rows = events.map(event =>
      normalizeServerEvent(numericStoreId, event)
    );

    if (rows.length > 0) {
      const serverTicketIds = new Set(
        rows
          .filter(row => row.event_type === "sale")
          .map(row => row.ticket_client_event_id)
          .filter(Boolean)
      );

      await offlineDb.transaction(
        "rw",
        offlineDb.salesLedgerEvents,
        offlineDb.salesLedgerSync,
        async () => {
          await offlineDb.salesLedgerEvents.bulkPut(
            rows
          );
          await removePromotedLocalEvents(
            numericStoreId,
            serverTicketIds
          );

          afterEventId = Number(
            response.data.next_after_event_id ||
            rows.at(-1)?.event_id ||
            afterEventId
          );

          await offlineDb.salesLedgerSync.put({
            store_id: numericStoreId,
            last_event_id: afterEventId,
            updated_at: new Date().toISOString()
          });
        }
      );

      imported += rows.length;
    }

    hasMore = Boolean(response.data?.has_more);

    if (events.length === 0) {
      hasMore = false;
    }
  }

  if (!syncState && imported === 0) {
    await offlineDb.salesLedgerSync.put({
      store_id: numericStoreId,
      last_event_id: afterEventId,
      updated_at: new Date().toISOString()
    });
  } else if (syncState && imported === 0) {
    await offlineDb.salesLedgerSync.update(
      numericStoreId,
      { updated_at: new Date().toISOString() }
    );
  }

  return { imported };
};

export const syncSalesLedger = async storeId => {
  if (!storeId || !navigator.onLine) {
    return { imported: 0, offline: true };
  }

  const key = Number(storeId);

  if (syncPromises.has(key)) {
    return syncPromises.get(key);
  }

  const promise = performLedgerSync(key)
    .finally(() => {
      syncPromises.delete(key);
    });

  syncPromises.set(key, promise);

  return promise;
};

const snapshotItem = (event, item, index) => {
  const localItem =
    event.local_snapshot?.items?.[index] || {};

  return {
    product_id: item.product_id,
    name:
      localItem.name ||
      `Product ${item.product_id}`,
    quantity: finiteNumber(item.quantity),
    cost: finiteNumber(localItem.cost),
    price: finiteNumber(item.price),
    combo_components:
      localItem.combo_components || []
  };
};

export const cacheAcceptedPendingSale = async (
  event,
  responseData
) => {
  if (
    event?.event_type !== "sale" ||
    !event?.client_event_id
  ) {
    return;
  }

  const items = event.payload?.items || [];
  const rows = items.map((item, index) => {
    const snapshot = snapshotItem(
      event,
      item,
      index
    );

    return {
      store_id: Number(event.store_id),
      ledger_key:
        `accepted:${event.client_event_id}:${index}`,
      event_id: null,
      event_type: "sale",
      ...snapshot,
      occurred_at: effectiveOccurredAt({
        client_created_at:
          event.client_created_at
      }),
      ticket_id: responseData?.ticket_id || null,
      store_ticket_number:
        responseData?.ticket_number || null,
      client_id: event.payload?.client_id || null,
      client_name_at_time:
        event.local_snapshot?.client_name || null,
      client_event_id:
        index === 0
          ? event.client_event_id
          : `${event.client_event_id}:local:${index}`,
      ticket_client_event_id:
        event.client_event_id,
      is_credit: Boolean(event.payload?.is_credit),
      status: "accepted-local"
    };
  });

  await offlineDb.salesLedgerEvents.bulkPut(rows);
};

const pendingEventsForStore = async storeId => {
  const pending = await offlineDb.pendingEvents
    .where("store_id")
    .equals(Number(storeId))
    .filter(event =>
      ["pending", "inventory_conflict"].includes(event.status) &&
      ["sale", "return"].includes(event.event_type)
    )
    .toArray();
  const products = await offlineDb.products
    .where("store_id")
    .equals(Number(storeId))
    .toArray();
  const productsById = new Map(
    products.map(product => [
      Number(product.product_id),
      product
    ])
  );

  return pending.flatMap(event => {
    const items = event.payload?.items || [];

    return items.map((item, index) => {
      const localItem =
        event.local_snapshot?.items?.[index] || {};
      const product = productsById.get(
        Number(item.product_id)
      ) || {};

      return {
        store_id: Number(storeId),
        ledger_key:
          `pending:${event.client_event_id}:${index}`,
        event_id: null,
        event_type: event.event_type,
        product_id: item.product_id,
        name:
          localItem.name ||
          product.name ||
          `Product ${item.product_id}`,
        quantity: finiteNumber(item.quantity),
        cost: finiteNumber(
          localItem.cost ?? item.cost ?? product.cost
        ),
        price: finiteNumber(
          item.price ?? localItem.price ?? product.price
        ),
        occurred_at: effectiveOccurredAt({
          client_created_at:
            event.client_created_at
        }),
        ticket_id: null,
        store_ticket_number: null,
        client_id: event.payload?.client_id || null,
        client_name_at_time:
          event.local_snapshot?.client_name || null,
        client_event_id:
          index === 0
            ? event.client_event_id
            : `${event.client_event_id}:pending:${index}`,
        ticket_client_event_id:
          event.client_event_id,
        is_credit: Boolean(event.payload?.is_credit),
        combo_components:
          localItem.combo_components || [],
        status: "pending"
      };
    });
  });
};

const allLedgerEvents = async storeId => {
  // Use a consistent snapshot while the sync worker promotes queued sales.
  const [stored, pending] = await offlineDb.transaction(
    "r",
    offlineDb.salesLedgerEvents,
    offlineDb.pendingEvents,
    offlineDb.products,
    async () => [
      await offlineDb.salesLedgerEvents.where("store_id").equals(Number(storeId)).toArray(),
      await pendingEventsForStore(storeId)
    ]
  );
  const syncedTicketIds = new Set(
    stored
      .filter(row => row.status === "synced")
      .map(row => row.ticket_client_event_id)
      .filter(Boolean)
  );
  const syncedReturnIds = new Set(
    stored
      .filter(row =>
        row.status === "synced" &&
        row.event_type === "return"
      )
      .map(row =>
        row.ticket_client_event_id ||
        row.client_event_id
      )
      .filter(Boolean)
  );
  const acceptedSaleIds = new Set(
    stored.filter(row => row.event_type === "sale" && row.status === "accepted-local")
      .map(row => row.ticket_client_event_id).filter(Boolean)
  );

  return [...stored, ...pending].filter(row => {
    if (row.status === "synced") {
      return true;
    }

    if (row.event_type === "sale") {
      return !syncedTicketIds.has(
        row.ticket_client_event_id
      ) && !(row.status === "pending" && acceptedSaleIds.has(row.ticket_client_event_id));
    }

    return !syncedReturnIds.has(
      row.ticket_client_event_id ||
      row.client_event_id
    );
  });
};

const eventsInRange = (events, startDate, endDate) =>
  events.filter(event => {
    const date = businessDate(event.occurred_at);
    return date >= startDate && date <= endDate;
  });

export const buildLocalSalesAnalysis = async ({
  storeId,
  startDate,
  endDate
}) => {
  const allEvents = await allLedgerEvents(storeId);
  const events = eventsInRange(
    allEvents,
    startDate,
    endDate
  );
  const products = new Map();
  const ticketKeys = new Set();
  let revenue = 0;
  let cost = 0;

  for (const event of events) {
    const direction =
      event.event_type === "return" ? -1 : 1;
    const quantity = finiteNumber(event.quantity);
    const eventRevenue =
      direction * quantity * finiteNumber(event.price);
    const eventCost =
      direction * quantity * finiteNumber(event.cost);

    revenue += eventRevenue;
    cost += eventCost;
    if (event.event_type === "sale") {
      ticketKeys.add(
        event.ticket_id != null
          ? `server:${event.ticket_id}`
          : `local:${event.ticket_client_event_id}`
      );
    }

    const productKey = Number(event.product_id);
    const current = products.get(productKey) || {
      product_id: event.product_id,
      name: event.name,
      units: 0,
      revenue: 0,
      cost: 0,
      profit: 0
    };

    current.units += direction * quantity;
    current.revenue += eventRevenue;
    current.cost += eventCost;
    current.profit += eventRevenue - eventCost;
    products.set(productKey, current);
  }

  const days = inclusiveDayCount(startDate, endDate);
  const tickets = ticketKeys.size;
  const grossProfit = revenue - cost;
  const productRows = [...products.values()].map(product => ({
    ...product,
    revenue: roundMoney(product.revenue),
    cost: roundMoney(product.cost),
    profit: roundMoney(product.profit)
  }));
  const pendingTicketCount = new Set(
    events
      .filter(event =>
        event.event_type === "sale" &&
        event.status === "pending"
      )
      .map(event => event.ticket_client_event_id)
  ).size;
  const syncState = await offlineDb.salesLedgerSync.get(
    Number(storeId)
  );

  const top = field => [...productRows]
    .sort((left, right) => right[field] - left[field])
    .slice(0, 10);

  return {
    summary: {
      revenue: roundMoney(revenue),
      profit: roundMoney(grossProfit),
      tickets,
      avg_daily_revenue: roundMoney(revenue / days),
      avg_daily_profit: roundMoney(grossProfit / days),
      avg_ticket_value:
        tickets > 0
          ? roundMoney(revenue / tickets)
          : 0
    },
    top_revenue_products: top("revenue"),
    top_profit_products: top("profit"),
    top_volume_products: top("units"),
    pending_ticket_count: pendingTicketCount,
    local_event_count: events.length,
    last_synced_at: syncState?.updated_at || null
  };
};

export const buildLocalSalesHistory = async ({
  storeId,
  startDate,
  endDate
}) => {
  const allEvents = await allLedgerEvents(storeId);
  const events = eventsInRange(
    allEvents,
    startDate,
    endDate
  ).filter(event => event.event_type === "sale");
  const tickets = new Map();

  for (const event of events) {
    const key = event.ticket_id != null
      ? `server:${event.ticket_id}`
      : `local:${event.ticket_client_event_id}`;
    const ticket = tickets.get(key) || {
      ticket_id: event.ticket_id,
      local_ticket_key: key,
      store_ticket_number:
        event.store_ticket_number,
      ticket_number: event.store_ticket_number,
      datetime: event.occurred_at,
      items: 0,
      revenue: 0,
      profit: 0,
      client_name_at_time:
        event.client_name_at_time,
      is_credit: event.is_credit,
      is_pending: event.status === "pending",
      ticket_client_event_id:
        event.ticket_client_event_id
    };

    ticket.items += 1;
    ticket.revenue +=
      finiteNumber(event.quantity) *
      finiteNumber(event.price);
    ticket.profit +=
      finiteNumber(event.quantity) *
      (
        finiteNumber(event.price) -
        finiteNumber(event.cost)
      );
    ticket.is_pending =
      ticket.is_pending || event.status === "pending";
    tickets.set(key, ticket);
  }

  const sales = [...tickets.values()]
    .map(ticket => ({
      ...ticket,
      revenue: roundMoney(ticket.revenue),
      profit: roundMoney(ticket.profit)
    }))
    .sort(
      (left, right) =>
        new Date(right.datetime) -
        new Date(left.datetime)
    );
  const syncState = await offlineDb.salesLedgerSync.get(
    Number(storeId)
  );

  return {
    sales,
    products: summarizeHistoryProducts(events),
    pending_ticket_count:
      sales.filter(sale => sale.is_pending).length,
    last_synced_at: syncState?.updated_at || null
  };
};

export const getLocalTicketDetails = async ({
  storeId,
  ticketId,
  ticketClientEventId
}) => {
  const events = (await allLedgerEvents(storeId))
    .filter(event =>
      event.event_type === "sale" &&
      (
        ticketId != null
          ? String(event.ticket_id) === String(ticketId)
          : event.ticket_client_event_id === ticketClientEventId
      )
    )
    .sort((left, right) =>
      String(left.ledger_key).localeCompare(
        String(right.ledger_key)
      )
    );

  if (events.length === 0) {
    return null;
  }

  const items = events.map(event => ({
    sale_event_id: event.event_id,
    product_id: event.product_id,
    name: event.name,
    quantity: event.quantity,
    price: event.price,
    cost: event.cost,
    line_total: roundMoney(
      finiteNumber(event.quantity) *
      finiteNumber(event.price)
    ),
    combo_components: event.combo_components || []
  }));
  const total = roundMoney(
    items.reduce(
      (sum, item) => sum + item.line_total,
      0
    )
  );

  return {
    ticket_id: events[0].ticket_id,
    store_ticket_number:
      events[0].store_ticket_number,
    ticket_number: events[0].store_ticket_number,
    client_name_at_time:
      events[0].client_name_at_time,
    datetime: events[0].occurred_at,
    is_credit: events[0].is_credit,
    items,
    total,
    profit: roundMoney(
      items.reduce(
        (sum, item) =>
          sum +
          item.quantity *
          (item.price - item.cost),
        0
      )
    )
  };
};
