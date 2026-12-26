import {
useEffect,
useState
} from "react";

import { useLang } from "../LanguageContext";
import apiClient from "../apiClient";
import ReceiptModal from "./ReceiptModal";
import { sortHistoryProducts } from "../salesHistoryProducts";
import "./SalesHistoryPanel.css";
import {
cacheTicketDetails,
getCachedReportRange,
getCachedTicketDetails
} from "../offlineReports";
import {
buildLocalSalesHistory,
getLocalTicketDetails,
syncSalesLedger
} from "../offlineSalesLedger";

import {
COLORS,
card,
input
} from "../uiStyles";

const getLocalDateValue = () => {
const now = new Date();

const localTime = new Date(
now.getTime() -
now.getTimezoneOffset() * 60000
);

return localTime
.toISOString()
.slice(0, 10);
};

const formatSaleDateTime = value => {
if (!value) {
return "—";
}

const normalizedValue =
String(value).replace(
/.(\d{3})\d*(?=[+-]\d{2}:\d{2}$|Z$)/,
".$1"
);

const parsedDate =
new Date(normalizedValue);

if (
Number.isNaN(
parsedDate.getTime()
)
) {
console.warn(
"INVALID SALES HISTORY DATETIME:",
value
);

return "—";

}

return parsedDate.toLocaleString(
"es-SV",
{
dateStyle: "short",
timeStyle: "medium"
}
);
};

function SalesHistoryPanel({
storeId,
storeName
}) {
const { t, lang } = useLang();

const [sales, setSales] =
useState([]);
const [products, setProducts] = useState(null);
const [listView, setListView] = useState("tickets");
const [appliedRange, setAppliedRange] = useState(null);
const [incompleteHistory, setIncompleteHistory] = useState(false);

const today =
getLocalDateValue();

const [startDate, setStartDate] =
useState(today);

const [endDate, setEndDate] =
useState(today);

const [
selectedTicket,
setSelectedTicket
] = useState(null);

const [
ticketDetails,
setTicketDetails
] = useState([]);

const [
selectedSale,
setSelectedSale
] = useState(null);

const [
ticketMetadata,
setTicketMetadata
] = useState({});

const [
receiptPreview,
setReceiptPreview
] = useState(null);

const [
detailsLoading,
setDetailsLoading
] = useState(false);

const [loading, setLoading] =
useState(false);

const [cacheInfo, setCacheInfo] =
useState(null);

const [loadError, setLoadError] =
useState("");

const [detailsCacheInfo, setDetailsCacheInfo] =
useState(null);

const [pendingTicketCount, setPendingTicketCount] =
useState(0);

const invalidDateRange =
!startDate ||
!endDate ||
startDate > endDate;

const loadSales = async () => {
if (
!storeId ||
invalidDateRange ||
loading
) {
return;
}

setLoading(true);
setLoadError("");
setIncompleteHistory(false);

try {
  let syncFailed = false;
  if (navigator.onLine) {
    try {
      await syncSalesLedger(storeId);
    } catch (syncError) {
      syncFailed = true;
      console.warn(
        "SALES LEDGER REFRESH ERROR:",
        syncError
      );
    }
  }

  const localHistory =
    await buildLocalSalesHistory({
      storeId,
      startDate,
      endDate
    });

  if (
    localHistory.last_synced_at ||
    localHistory.sales.length > 0 ||
    localHistory.pending_ticket_count > 0
  ) {
    setSales(localHistory.sales);
    setProducts(localHistory.products);
    setAppliedRange([startDate, endDate]);
    setIncompleteHistory(!localHistory.last_synced_at || syncFailed);
    setPendingTicketCount(
      localHistory.pending_ticket_count || 0
    );
    setCacheInfo(
      !navigator.onLine || syncFailed
        ? localHistory.last_synced_at
        : null
    );
    return;
  }

  let cached = null;

  try {
    cached = await getCachedReportRange({
      storeId,
      kind: "sales-history",
      startDate,
      endDate
    });
  } catch (cacheError) {
    console.error(
      "LEGACY SALES HISTORY CACHE READ ERROR:",
      cacheError
    );
  }

  if (!cached) {
    throw new Error(
      t("offline_ledger_not_ready")
    );
  }

  setSales(cached.data?.sales || []);
  setProducts(null);
  setAppliedRange([startDate, endDate]);
  setPendingTicketCount(0);
  setCacheInfo(cached.cached_at);
} catch (error) {
  console.error(
    "SALES HISTORY LOAD ERROR:",
    error
  );

  setSales([]);
  setProducts(null);
  setAppliedRange(null);
  setPendingTicketCount(0);
  setCacheInfo(null);
  setLoadError(
    String(
      error.response?.data?.detail ||
      error.message ||
      t("offline_ledger_not_ready")
    )
  );
} finally {
  setLoading(false);
}

};

useEffect(() => {
if (!storeId) return undefined;

const timeoutId = window.setTimeout(
loadSales,
0
);

return () => window.clearTimeout(timeoutId);
}, [storeId]);

const openTicket = async sale => {
if (detailsLoading) {
return;
}

setDetailsLoading(true);

try {
  const localDetails =
    await getLocalTicketDetails({
      storeId,
      ticketId: sale.ticket_id,
      ticketClientEventId:
        sale.ticket_client_event_id
    });

  if (localDetails) {
    setTicketDetails(
      localDetails.items || []
    );
    setSelectedTicket(
      sale.ticket_id ??
      sale.local_ticket_key
    );
    setSelectedSale(sale);
    setTicketMetadata(localDetails);
    setDetailsCacheInfo(
      sale.is_pending
        ? "pending"
        : null
    );
    return;
  }

  if (sale.ticket_id == null) {
    throw new Error(
      t("offline_ticket_unavailable")
    );
  }

  const response =
    await apiClient.get(
      "/ticket-details",
      {
        params: {
          store_id: storeId,
          ticket_id:
            sale.ticket_id
        }
      }
    );

  setTicketDetails(
    response.data.items || []
  );

  setSelectedTicket(
    sale.ticket_id
  );

  setSelectedSale(sale);

  setTicketMetadata(
    response.data || {}
  );

  setDetailsCacheInfo(null);

  try {
    await cacheTicketDetails({
      storeId,
      ticketId: sale.ticket_id,
      data: response.data
    });
  } catch (cacheError) {
    console.error(
      "TICKET DETAILS CACHE ERROR:",
      cacheError
    );
  }
} catch (error) {
  console.error(
    "TICKET DETAILS LOAD ERROR:",
    error
  );

  const canUseCache =
    !error.response ||
    error.response.status >= 500;

  let cached = null;

  if (canUseCache) {
    try {
      cached =
        await getCachedTicketDetails({
          storeId,
          ticketId: sale.ticket_id
        });
    } catch (cacheError) {
      console.error(
        "TICKET DETAILS CACHE READ ERROR:",
        cacheError
      );
    }
  }

  if (cached) {
    setTicketDetails(
      cached.data?.items || []
    );
    setSelectedTicket(sale.ticket_id);
    setSelectedSale(sale);
    setTicketMetadata(
      cached.data || {}
    );
    setDetailsCacheInfo(
      cached.cached_at
    );
  } else {
    alert(
      canUseCache
        ? t("offline_ticket_unavailable")
        : String(
            error.response?.data?.detail ||
            error.message ||
            t("offline_ticket_unavailable")
          )
    );
  }
} finally {
  setDetailsLoading(false);
}

};

const closeTicket = () => {
setSelectedTicket(null);
setTicketDetails([]);
setSelectedSale(null);
setTicketMetadata({});
setDetailsCacheInfo(null);
};

const formatCacheTime = value =>
new Date(value).toLocaleString(
lang === "es" ? "es-SV" : "en-US",
{
dateStyle: "short",
timeStyle: "short"
}
);

const getTicketNumber = sale =>
sale?.store_ticket_number ??
sale?.ticket_number ??
(
sale?.is_pending
  ? t("pending_synchronization")
  : null
) ??
sale?.ticket_id ??
"—";

const getFiniteNumber = (
values,
fallback = 0
) => {
for (const value of values) {
if (
value !== null &&
value !== undefined &&
value !== "" &&
Number.isFinite(Number(value))
) {
return Number(value);
}
}

return fallback;

};

const openReceiptPreview = () => {
if (!selectedSale) {
return;
}

const receiptItems = ticketDetails.map(
  (item, index) => {
    const quantity = getFiniteNumber(
      [item.quantity],
      0
    );

    const lineTotal = getFiniteNumber(
      [
        item.line_total,
        item.total
      ],
      0
    );

    const price = getFiniteNumber(
      [
        item.price,
        item.unit_price,
        item.price_at_time
      ],
      quantity > 0
        ? lineTotal / quantity
        : 0
    );

    return {
      product_id:
        item.product_id ?? index,

      name:
        item.name ||
        item.product_name ||
        "—",

      quantity,
      price,
      combo_components: item.combo_components || []
    };
  }
);

const calculatedSubtotal =
  receiptItems.reduce(
    (sum, item) =>
      sum +
      Number(item.quantity) *
        Number(item.price),
    0
  );

const total = getFiniteNumber(
  [
    ticketMetadata.total,
    ticketMetadata.revenue,
    selectedSale.revenue
  ],
  calculatedSubtotal
);

const subtotal = getFiniteNumber(
  [
    ticketMetadata.subtotal,
    selectedSale.subtotal
  ],
  calculatedSubtotal || total
);

const discountAmount =
  getFiniteNumber(
    [
      ticketMetadata.discount_amount,
      ticketMetadata.discount,
      selectedSale.discount_amount
    ],
    Math.max(
      subtotal - total,
      0
    )
  );

setReceiptPreview({
  storeName:
    ticketMetadata.store_name ||
    selectedSale.store_name ||
    storeName ||
    `Store ${storeId}`,

  createdAt:
    ticketMetadata.datetime ||
    selectedSale.datetime,

  ticketId:
    selectedSale.ticket_id,

  ticketNumber:
    ticketMetadata.store_ticket_number ??
    ticketMetadata.ticket_number ??
    getTicketNumber(selectedSale),

  clientName:
    ticketMetadata.client_name ||
    ticketMetadata.client_name_at_time ||
    selectedSale.client_name ||
    selectedSale.client_name_at_time ||
    null,

  isCredit:
    Boolean(
      ticketMetadata.is_credit ??
      selectedSale.is_credit
    ),

  dueDate:
    ticketMetadata.due_date ||
    selectedSale.due_date ||
    null,

  clientEventId:
    ticketMetadata.client_event_id ||
    selectedSale.client_event_id ||
    null,

  items: receiptItems,
  subtotal,
  discountAmount,
  total
});

};

return (
<div
className="sales-history-panel"
style={{
display: "flex",
flexDirection: "column",
flex: 1,
minHeight: 0
}}
>
<div
className="sales-history-card"
style={{
...card,
display: "flex",
flexDirection: "column",
flex: 1,
minHeight: 0
}}
>
<div className="sales-history-heading">
<h2
style={{
margin: 0
}}
>
{t("sales_history")}
</h2>
  <div className="sales-history-switch" role="group" aria-label={t("sales_history")}>
    {["tickets", "products"].map(mode => (
      <button
        key={mode}
        type="button"
        aria-pressed={listView === mode}
        onClick={() => setListView(mode)}
      >
        {t(mode === "tickets" ? "history_ticket_list" : "history_product_list")}
      </button>
    ))}
  </div>
</div>

    {/* FILTERS */}
    <div
      className="sales-history-filters"
      style={{
        display: "flex",
        gap: 8,
        marginBottom: 12,
        flexWrap: "wrap",
        alignItems: "center"
      }}
    >
      <input
        type="date"
        value={startDate}
        onChange={event =>
          setStartDate(
            event.target.value
          )
        }
        style={{
          ...input,
          minHeight: 38
        }}
      />

      <input
        type="date"
        value={endDate}
        onChange={event =>
          setEndDate(
            event.target.value
          )
        }
        style={{
          ...input,
          minHeight: 38
        }}
      />

      <button
        type="button"
        onClick={loadSales}
        disabled={
          invalidDateRange ||
          loading
        }
        style={{
          background:
            COLORS.primary,
          border: "none",
          borderRadius: 8,
          minHeight: 38,
          padding: "8px 16px",
          color: "white",
          fontWeight: 600,
          opacity:
            invalidDateRange ||
            loading
              ? 0.5
              : 1,
          cursor:
            invalidDateRange ||
            loading
              ? "default"
              : "pointer"
        }}
      >
        {loading
          ? t("loading")
          : t("apply") ||
            "Apply"}
      </button>
    </div>

    <div
      className="sales-history-list"
      style={{
        flex: 1,
        overflowY: "auto",
        overflowX: "hidden",
        minHeight: 0,
        display: "flex",
        flexDirection: "column",
        gap: 8
      }}
    >
    {appliedRange && (startDate !== appliedRange[0] || endDate !== appliedRange[1]) && (
      <div className="sales-history-note" role="status">
        {t("history_showing_range")} {appliedRange.join(" – ")}
      </div>
    )}
    {incompleteHistory && (
      <div className="sales-history-note" role="status">
        {t("history_incomplete")}
      </div>
    )}
    {cacheInfo && (
      <div
        role="status"
        style={{
          marginBottom: 12,
          padding: "8px 10px",
          borderRadius: 8,
          background: "rgba(255, 184, 77, 0.12)",
          color: COLORS.textDim,
          fontSize: 12
        }}
      >
        {t("offline_cached_report")} {formatCacheTime(cacheInfo)}
      </div>
    )}

    {pendingTicketCount > 0 && (
      <div
        role="status"
        style={{
          marginBottom: 12,
          padding: "8px 10px",
          borderRadius: 8,
          background: "rgba(255, 184, 77, 0.12)",
          color: COLORS.textDim,
          fontSize: 12
        }}
      >
        {t("offline_pending_history")
          .replace("{count}", pendingTicketCount)}
      </div>
    )}

    {loadError && (
      <div
        role="alert"
        style={{
          marginBottom: 12,
          padding: "8px 10px",
          borderRadius: 8,
          background: "rgba(255, 92, 92, 0.12)",
          color: COLORS.danger || "#ff5c5c",
          fontSize: 12
        }}
      >
        {loadError}
      </div>
    )}

    {/* SALES LIST */}
      {listView === "products" && !loadError && (
        <>
          {products !== null && (
            <div className="sales-history-note">{t("history_product_list_note")}</div>
          )}
          {products === null && !loading && (
            <div className="sales-history-note" role="status">
              {t("history_product_list_unavailable")}
            </div>
          )}
          {products?.length > 0 && (
            <table className="sales-history-products">
              <thead>
                <tr>
                  <th scope="col">{t("product_name")}</th>
                  <th scope="col">{t("history_quantity_sold")}</th>
                  <th scope="col">{t("total_revenue")}</th>
                  <th scope="col">{t("history_total_profit")}</th>
                </tr>
              </thead>
              <tbody>
                {sortHistoryProducts(products, lang).map(product => (
                  <tr key={product.product_id}>
                    <th scope="row">{product.name}</th>
                    <td>{new Intl.NumberFormat(lang === "es" ? "es-SV" : "en-US", { maximumFractionDigits: 6 }).format(product.units)}</td>
                    <td className="history-revenue">${product.revenue.toFixed(2)}</td>
                    <td>${product.profit.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {!loading && products?.length === 0 && (
            <div className="sales-history-note">{t("no_data")}</div>
          )}
        </>
      )}
      {listView === "tickets" && Array.isArray(sales) &&
        sales.map(sale => (
          <div
            key={sale.local_ticket_key ?? sale.ticket_id}
            style={{
              background:
                COLORS.panelAlt,
              borderRadius: 10,
              padding: 10,
              display: "flex",
              justifyContent:
                "space-between",
              alignItems: "center",
              gap: 12
            }}
          >
            <div>
              <div
                style={{
                  fontWeight: 500
                }}
              >
                {t("ticket")} #
                {getTicketNumber(
                  sale
                )}
              </div>

              <div
                style={{
                  fontSize: 12,
                  color:
                    COLORS.textDim
                }}
              >
                {formatSaleDateTime(
                  sale.datetime
                )}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10
              }}
            >
              <div
                style={{
                  fontWeight: "bold",
                  color:
                    COLORS.primary
                }}
              >
                $
                {Number(
                  sale.revenue || 0
                ).toFixed(2)}
              </div>

              <button
                type="button"
                onClick={() =>
                  openTicket(sale)
                }
                disabled={detailsLoading}
                style={{
                  background:
                    COLORS.primary,
                  border: "none",
                  borderRadius: 6,
                  padding: "4px 8px",
                  color: "white",
                  cursor: "pointer",
                  fontSize: 12,
                  opacity:
                    detailsLoading
                      ? 0.6
                      : 1
                }}
              >
                {t("details") ||
                  "Details"}
              </button>
            </div>
          </div>
        ))}

      {listView === "tickets" && !loading &&
        sales.length === 0 && (
          <div
            style={{
              color:
                COLORS.textDim,
              textAlign: "center",
              padding: 18
            }}
          >
            {t("no_data") ||
              "No data"}
          </div>
        )}
    </div>
  </div>

  {/* TICKET DETAILS MODAL */}
  {selectedTicket !== null && (
    <div
      onClick={closeTicket}
      style={{
        position: "fixed",
        inset: 0,
        background:
          "rgba(0,0,0,0.6)",
        display: "flex",
        justifyContent:
          "center",
        alignItems: "center",
        zIndex: 999
      }}
    >
      <div
        onClick={event =>
          event.stopPropagation()
        }
        style={{
          background:
            COLORS.panel,
          padding: 20,
          borderRadius: 12,
          width: "90%",
          maxWidth: 400,
          color: COLORS.text
        }}
      >
        <h3
          style={{
            marginBottom: 10
          }}
        >
          {t("ticket")} #
          {getTicketNumber(
            selectedSale
          )}
        </h3>

        {detailsCacheInfo && (
          <div
            role="status"
            style={{
              marginBottom: 10,
              color: COLORS.textDim,
              fontSize: 12
            }}
          >
            {detailsCacheInfo === "pending"
              ? t("pending_synchronization")
              : `${t("offline_cached_ticket")} ${formatCacheTime(detailsCacheInfo)}`}
          </div>
        )}

        <div
          style={{
            display: "flex",
            flexDirection:
              "column",
            gap: 6,
            maxHeight: 300,
            overflowY: "auto",
            marginBottom: 10
          }}
        >
          {ticketDetails.map(
            (item, index) => (
              <div
                key={
                  item.product_id ??
                  index
                }
                style={{
                  background:
                    COLORS.panelAlt,
                  padding: 8,
                  borderRadius: 6
                }}
              >
                <div>{item.name} x{item.quantity} — ${Number(item.line_total || 0).toFixed(2)}</div>
                {item.combo_components?.length > 0 && (
                  <small style={{ color: COLORS.textDim }}>
                    {item.combo_components.map(component => `${component.quantity_per_combo}× ${component.name}`).join(" · ")}
                  </small>
                )}
              </div>
            )
          )}
        </div>

        <div
          style={{
            display: "flex",
            gap: 8
          }}
        >
          <button
            type="button"
            onClick={openReceiptPreview}
            style={{
              background:
                COLORS.primary,
              border: "none",
              borderRadius: 8,
              padding: "8px 12px",
              color: "white",
              cursor: "pointer",
              flex: 1,
              fontWeight: 600
            }}
          >
            {t("print_receipt") ||
              "Print Receipt"}
          </button>

          <button
            type="button"
            onClick={closeTicket}
            style={{
              background:
                COLORS.panelAlt,
              border:
                `1px solid ${COLORS.border}`,
              borderRadius: 8,
              padding: "8px 12px",
              color: "white",
              cursor: "pointer",
              flex: 1,
              fontWeight: 600
            }}
          >
            {t("back") ||
              "Back"}
          </button>
        </div>
      </div>
    </div>
  )}

  {receiptPreview && (
    <ReceiptModal
      receipt={receiptPreview}
      onClose={() =>
        setReceiptPreview(null)
      }
    />
  )}
</div>

);
}

export default SalesHistoryPanel;
