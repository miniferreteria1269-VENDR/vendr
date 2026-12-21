import { offlineDb } from "./offlineDb";

const cacheKeyForRange = (
  kind,
  startDate,
  endDate
) => `${kind}:${startDate}:${endDate}`;

export const cacheReportRange = async ({
  storeId,
  kind,
  startDate,
  endDate,
  data
}) => {
  const cacheKey = cacheKeyForRange(
    kind,
    startDate,
    endDate
  );

  await offlineDb.reportCaches.put({
    store_id: Number(storeId),
    cache_key: cacheKey,
    kind,
    data,
    cached_at: new Date().toISOString()
  });
};

export const getCachedReportRange = async ({
  storeId,
  kind,
  startDate,
  endDate
}) => offlineDb.reportCaches.get([
  Number(storeId),
  cacheKeyForRange(kind, startDate, endDate)
]);

export const cacheTicketDetails = async ({
  storeId,
  ticketId,
  data
}) => {
  const cacheKey = `ticket:${ticketId}`;

  await offlineDb.reportCaches.put({
    store_id: Number(storeId),
    cache_key: cacheKey,
    kind: "ticket",
    data,
    cached_at: new Date().toISOString()
  });
};

export const getCachedTicketDetails = async ({
  storeId,
  ticketId
}) => offlineDb.reportCaches.get([
  Number(storeId),
  `ticket:${ticketId}`
]);
