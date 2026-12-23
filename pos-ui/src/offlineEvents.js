import Dexie from "dexie";

import apiClient from "./apiClient.js";
import { offlineDb } from "./offlineDb.js";
import { isStockEvent } from "./inventoryIntegrity.js";
import {
  cacheAcceptedPendingSale
} from "./offlineSalesLedger.js";

export const PENDING_EVENT_SYNCED_EVENT =
  "vendr:pending-event-synced";

// A newly finalized ticket must not bypass older offline stock movements.
export const hasEarlierStockEvents = async event => {
  const events = await offlineDb.pendingEvents.where("store_id")
    .equals(event.store_id).sortBy("created_at");
  return events.some(other => other.client_event_id !== event.client_event_id &&
    isStockEvent(other) &&
    (other.created_at < event.client_created_at ||
      (other.created_at === event.client_created_at &&
       other.client_event_id < event.client_event_id)));
};

/**
 * Stores an event locally exactly once.
 *
 * Returns created: false when this client_event_id is
 * already in the queue. This prevents retries or double
 * clicks from applying local inventory changes twice.
 */
export const savePendingEvent = async ({
  client_event_id,
  event_type,
  store_id,
  device_id,
  client_created_at,
  local_snapshot,
  payload
}) => {
  if (!client_event_id) {
    throw new Error(
      "A pending event requires client_event_id"
    );
  }

  if (!event_type) {
    throw new Error(
      "A pending event requires event_type"
    );
  }

  try {
    await offlineDb.pendingEvents.add({
      client_event_id,
      event_type,
      store_id,
      device_id,
      client_created_at,
      local_snapshot,
      payload,
      status: "pending",
      created_at:
        client_created_at ||
        new Date().toISOString(),
      retry_count: 0,
      last_error: null
    });

    return {
      created: true
    };
  } catch (error) {
    if (
      error instanceof
        Dexie.ConstraintError ||
      error?.name ===
        "ConstraintError"
    ) {
      return {
        created: false
      };
    }

    throw error;
  }
};

/**
 * Removes a queue row when the corresponding local
 * inventory transaction could not be applied and was
 * rolled back. Never use this after backend acceptance.
 */
export const discardPendingEvent =
  async clientEventId => {
    if (!clientEventId) return;

    await offlineDb.pendingEvents.delete(
      clientEventId
    );
  };

const validateAcceptedStatus = (
  responseData,
  eventLabel
) => {
  if (
    responseData.status !== "accepted" &&
    responseData.status !==
      "already_processed"
  ) {
    throw new Error(
      `Unexpected ${eventLabel} status: ${responseData.status}`
    );
  }

  return responseData;
};

const submitSaleEvent = async event => {
  const response = await apiClient.post(
    "/sale-ticket",
    event.payload
  );

  return validateAcceptedStatus(
    response.data,
    "sale"
  );
};

const submitReturnEvent = async event => {
  const response = await apiClient.post(
    "/returns",
    event.payload
  );

  return validateAcceptedStatus(
    response.data,
    "return/refund"
  );
};

const submitCashEvent = async event => {
  const response = await apiClient.post(
    "/cash-event",
    event.payload
  );

  return validateAcceptedStatus(
    response.data,
    "cash event"
  );
};

const submitIntakeEvent = async event => {
  const response = await apiClient.post(
    "/intake-ticket",
    event.payload
  );

  return validateAcceptedStatus(
    response.data,
    "intake"
  );
};

const submitStockAdjustmentEvent =
  async event => {
    const response = await apiClient.post(
      "/stock-adjustment",
      event.payload
    );

    return validateAcceptedStatus(
      response.data,
      "stock adjustment"
    );
  };

const submitTransferDispatchEvent =
  async event => {
    const response = await apiClient.post(
      "/transfer-tickets",
      event.payload
    );

    return validateAcceptedStatus(
      response.data,
      "transfer dispatch"
    );
  };

/**
 * Routes a local event to the correct backend endpoint.
 */
const inFlight = new Map();
export const submitPendingEvent = event => {
  if (inFlight.has(event.client_event_id)) return inFlight.get(event.client_event_id);
  const request = submitPendingEventOnce(event).finally(() => inFlight.delete(event.client_event_id));
  inFlight.set(event.client_event_id, request);
  return request;
};

const submitPendingEventOnce =
  async event => {
    if (isStockEvent(event) && await hasEarlierStockEvents(event)) {
      throw new Error("Earlier inventory transactions must synchronize first");
    }
    let responseData;

    switch (event.event_type) {
      case "sale":
        responseData =
          await submitSaleEvent(event);
        break;

      case "return":
        responseData =
          await submitReturnEvent(event);
        break;

      case "revenue":
      case "expense":
      case "cash_adjustment_positive":
      case "cash_adjustment_negative":
      case "cash_transfer_in":
      case "cash_transfer_out":
      case "strongbox_adjustment_positive":
      case "strongbox_adjustment_negative":
        responseData =
          await submitCashEvent(event);
        break;

      case "intake":
        responseData =
          await submitIntakeEvent(event);
        break;

      case "stock_adjustment":
        responseData =
          await submitStockAdjustmentEvent(
            event
          );
        break;

      case "transfer_dispatch":
        responseData =
          await submitTransferDispatchEvent(
            event
          );
        break;

      default:
        throw new Error(
          `Unsupported pending event type: ${event.event_type}`
        );
    }

    if (event.event_type === "sale") {
      try {
        await cacheAcceptedPendingSale(
          event,
          responseData
        );
      } catch (cacheError) {
        console.error(
          "ACCEPTED SALE LEDGER CACHE ERROR:",
          cacheError
        );
      }
    }

    /*
     * Delete the local queue entry only after the backend
     * accepts the event or confirms it was already processed.
     */
    await offlineDb.pendingEvents.delete(
      event.client_event_id
    );

    /*
     * Let the active UI offer contextual follow-up work
     * only after the backend has accepted the inventory
     * event. This also covers events synchronized later
     * after the device comes back online.
     */
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent(
          PENDING_EVENT_SYNCED_EVENT,
          {
            detail: {
              event,
              responseData
            }
          }
        )
      );
    }

    return responseData;
  };

/**
 * Moves records from the original pendingSales table
 * into the new generic pendingEvents table.
 *
 * The original row is deleted only after the generic
 * event has been saved safely.
 */
export const migratePendingSalesToEvents =
  async () => {
    const oldSales =
      await offlineDb.pendingSales.toArray();

    let migrated = 0;

    for (const sale of oldSales) {
      const {
        status,
        created_at,
        synced_at,
        ...salePayload
      } = sale;

      const result =
        await savePendingEvent({
          client_event_id:
            sale.client_event_id,

          event_type:
            "sale",

          store_id:
            sale.store_id,

          device_id:
            sale.device_id,

          client_created_at:
            sale.client_created_at ||
            created_at,

          payload:
            salePayload
        });

      /*
       * Whether newly created or already present,
       * the generic queue now owns this event.
       */
      const genericEventExists =
        result.created ||
        Boolean(
          await offlineDb.pendingEvents.get(
            sale.client_event_id
          )
        );

      if (genericEventExists) {
        await offlineDb.pendingSales.delete(
          sale.client_event_id
        );

        migrated += 1;
      }
    }

    return migrated;
  };

/**
 * Returns the number of events currently waiting
 * to synchronize.
 */
export const getPendingEventCount =
  async () => {
    return offlineDb.pendingEvents.count();
  };

/**
 * Returns true when at least one event is waiting
 * to synchronize.
 */
export const hasPendingEvents =
  async () => {
    const count =
      await getPendingEventCount();

    return count > 0;
  };
