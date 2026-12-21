import {
  useEffect,
  useState
} from "react";

import {
  useLang
} from "../LanguageContext";

import {
  getCachedReportRange
} from "../offlineReports";
import {
  buildLocalSalesAnalysis,
  syncSalesLedger
} from "../offlineSalesLedger";

import AIWeeklyBriefPanel from "./AIWeeklyBriefPanel";
import ContextHelp from "./ContextHelp";

import {
  COLORS,
  card,
  btnPrimary,
  btnSecondary,
  input
} from "../uiStyles";

const getLocalDateValue = () => {
  const now = new Date();

  const localDate = new Date(
    now.getTime() -
    now.getTimezoneOffset() * 60000
  );

  return localDate
    .toISOString()
    .slice(0, 10);
};

function SalesAnalysisPanel({
  storeId
}) {
  const { t, lang } = useLang();

  const today =
    getLocalDateValue();

  const [
    startDate,
    setStartDate
  ] = useState(today);

  const [
    endDate,
    setEndDate
  ] = useState(today);

  const [
    summary,
    setSummary
  ] = useState({});

  const [
    topRevenue,
    setTopRevenue
  ] = useState([]);

  const [
    topProfit,
    setTopProfit
  ] = useState([]);

  const [
    topVolume,
    setTopVolume
  ] = useState([]);

  const [
    loading,
    setLoading
  ] = useState(false);

  const [
    errorMessage,
    setErrorMessage
  ] = useState("");

  const [
    reportInfo,
    setReportInfo
  ] = useState({
    pendingTicketCount: 0,
    lastSyncedAt: null,
    offline: false,
    legacyCache: false
  });

  const [
    analysisView,
    setAnalysisView
  ] = useState("sales");

  const invalidDateRange =
    !startDate ||
    !endDate ||
    startDate > endDate;

  const loadAnalysis = async () => {
    if (
      !storeId ||
      invalidDateRange ||
      loading
    ) {
      return;
    }

    setLoading(true);
    setErrorMessage("");

    try {
      if (navigator.onLine) {
        try {
          await syncSalesLedger(storeId);
        } catch (syncError) {
          console.warn(
            "SALES LEDGER REFRESH ERROR:",
            syncError
          );
        }
      }

      const localAnalysis =
        await buildLocalSalesAnalysis({
          storeId,
          startDate,
          endDate
        });

      const localLedgerReady = Boolean(
        localAnalysis.last_synced_at ||
        localAnalysis.local_event_count > 0 ||
        localAnalysis.pending_ticket_count > 0
      );

      if (localLedgerReady) {
        setSummary(
          localAnalysis.summary || {}
        );
        setTopRevenue(
          localAnalysis.top_revenue_products || []
        );
        setTopProfit(
          localAnalysis.top_profit_products || []
        );
        setTopVolume(
          localAnalysis.top_volume_products || []
        );
        setReportInfo({
          pendingTicketCount:
            localAnalysis.pending_ticket_count || 0,
          lastSyncedAt:
            localAnalysis.last_synced_at,
          offline: !navigator.onLine,
          legacyCache: false
        });
        return;
      }

      let cached = null;

      try {
        cached = await getCachedReportRange({
          storeId,
          kind: "sales-analysis",
          startDate,
          endDate
        });
      } catch (cacheError) {
        console.error(
          "LEGACY SALES ANALYSIS CACHE READ ERROR:",
          cacheError
        );
      }

      if (!cached) {
        throw new Error(
          t("offline_ledger_not_ready")
        );
      }

      const cachedData = cached.data || {};
      setSummary(cachedData.summary || {});
      setTopRevenue(
        cachedData.top_revenue_products || []
      );
      setTopProfit(
        cachedData.top_profit_products || []
      );
      setTopVolume(
        cachedData.top_volume_products || []
      );
      setReportInfo({
        pendingTicketCount: 0,
        lastSyncedAt: cached.cached_at,
        offline: !navigator.onLine,
        legacyCache: true
      });
    } catch (error) {
      console.error(
        "COULD NOT LOAD SALES ANALYSIS:",
        error
      );

      setErrorMessage(
        String(
          error.response?.data?.detail ||
          error.message ||
          t("offline_ledger_not_ready")
        )
      );
      setSummary({});
      setTopRevenue([]);
      setTopProfit([]);
      setTopVolume([]);
      setReportInfo({
        pendingTicketCount: 0,
        lastSyncedAt: null,
        offline: !navigator.onLine,
        legacyCache: false
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!storeId) return undefined;

    const timeoutId = window.setTimeout(
      loadAnalysis,
      0
    );

    return () => window.clearTimeout(timeoutId);
  }, [storeId]);

  const formatMoney = value =>
    Number(
      value || 0
    ).toFixed(2);

  const formatCacheTime = value =>
    new Date(value).toLocaleString(
      lang === "es" ? "es-SV" : "en-US",
      {
        dateStyle: "short",
        timeStyle: "short"
      }
    );

  return (
    <div
      className="sales-analysis-panel"
      style={{
        padding: 16,
        flex: 1,
        minHeight: 0,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box"
      }}
    >
      <h2
        className="analysis-desktop-title"
        style={{
          marginBottom: 12,
          display: "flex",
          alignItems: "center"
        }}
      >
        {analysisView === "weekly"
          ? t("weekly_brief")
          : t("sales_analysis")}
        <ContextHelp topic={analysisView === "weekly" ? "weeklyBrief" : "salesAnalysis"} />
      </h2>

      <div
        className="analysis-desktop-view-tabs"
        style={{
          display: "flex",
          gap: 8,
          flexWrap: "wrap",
          marginBottom: 16
        }}
      >
        <button
          type="button"
          onClick={() =>
            setAnalysisView("sales")
          }
          style={
            analysisView === "sales"
              ? btnPrimary
              : btnSecondary
          }
        >
          {t("sales_analysis")}
        </button>

        <button
          type="button"
          onClick={() =>
            setAnalysisView("weekly")
          }
          style={
            analysisView === "weekly"
              ? btnPrimary
              : btnSecondary
          }
        >
          {t("weekly_brief")}
        </button>
      </div>

      <div className="analysis-mobile-toolbar">
        {analysisView === "sales" && (
          <>
            <input
              type="date"
              aria-label="Start date"
              value={startDate}
              onChange={event => setStartDate(event.target.value)}
              style={input}
            />
            <input
              type="date"
              aria-label="End date"
              value={endDate}
              onChange={event => setEndDate(event.target.value)}
              style={input}
            />
            <button
              type="button"
              onClick={loadAnalysis}
              disabled={loading || invalidDateRange}
              style={{
                ...btnPrimary,
                opacity: loading || invalidDateRange ? 0.6 : 1,
                cursor: loading || invalidDateRange ? "not-allowed" : "pointer"
              }}
            >
              {loading ? t("loading") || "Loading..." : t("apply")}
            </button>
          </>
        )}

        <button
          type="button"
          onClick={() => setAnalysisView("sales")}
          style={analysisView === "sales" ? btnPrimary : btnSecondary}
        >
          {t("sales_analysis")}
        </button>
        <button
          type="button"
          onClick={() => setAnalysisView("weekly")}
          style={analysisView === "weekly" ? btnPrimary : btnSecondary}
        >
          {t("weekly_brief")}
        </button>
      </div>

      {analysisView === "weekly" ? (
        <AIWeeklyBriefPanel
          storeId={storeId}
        />
      ) : (
        <div
          className="sales-analysis-scroll"
          style={{
            flex: 1,
            minHeight: 0,
            overflowY: "auto",
            paddingRight: 4,
            scrollbarGutter: "stable"
          }}
        >

      {/* DATE RANGE */}
      <div
        className="analysis-desktop-date-range"
        style={{
          display: "flex",
          gap: 10,
          alignItems: "center",
          marginBottom: 16,
          flexWrap: "wrap"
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
          style={input}
        />

        <input
          type="date"
          value={endDate}
          onChange={event =>
            setEndDate(
              event.target.value
            )
          }
          style={input}
        />

        <button
          type="button"
          onClick={loadAnalysis}
          disabled={
            loading ||
            invalidDateRange
          }
          style={{
            ...btnPrimary,
            opacity:
              loading ||
              invalidDateRange
                ? 0.6
                : 1,
            cursor:
              loading ||
              invalidDateRange
                ? "not-allowed"
                : "pointer"
          }}
        >
          {loading
            ? t("loading") ||
              "Loading..."
            : t("apply")}
        </button>
      </div>

      {errorMessage && (
        <div
          style={{
            marginBottom: 16,
            padding: 10,
            borderRadius: 8,
            background:
              "rgba(255, 92, 92, 0.12)",
            color:
              COLORS.danger ||
              "#ff5c5c"
          }}
        >
          {errorMessage}
        </div>
      )}

      {reportInfo.pendingTicketCount > 0 && (
        <div
          role="status"
          style={{
            marginBottom: 16,
            padding: 10,
            borderRadius: 8,
            background: "rgba(255, 184, 77, 0.12)",
            color: COLORS.textDim,
            fontSize: 12
          }}
        >
          {t("offline_preliminary_sales")
            .replace(
              "{count}",
              reportInfo.pendingTicketCount
            )}
        </div>
      )}

      {reportInfo.offline && reportInfo.lastSyncedAt && (
        <div
          role="status"
          style={{
            marginBottom: 16,
            padding: 10,
            borderRadius: 8,
            background: "rgba(255, 184, 77, 0.12)",
            color: COLORS.textDim,
            fontSize: 12
          }}
        >
          {reportInfo.legacyCache
            ? t("offline_cached_report")
            : t("offline_local_ledger")} {formatCacheTime(reportInfo.lastSyncedAt)}
        </div>
      )}

      {/* SUMMARY CARDS */}
      <div
        className="analysis-metrics-grid"
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(125px, 1fr))",
          gap: 10,
          marginBottom: 16
        }}
      >
        <Metric
          label={t("revenue")}
          value={`$${formatMoney(
            summary.revenue
          )}`}
        />

        <Metric
          label={t("profit")}
          value={`$${formatMoney(
            summary.profit
          )}`}
        />

        <Metric
          label={t("tickets")}
          value={
            summary.tickets || 0
          }
        />

        <Metric
          label={t(
            "avg_daily_revenue"
          )}
          value={`$${formatMoney(
            summary.avg_daily_revenue
          )}`}
        />

        <Metric
          label={t(
            "avg_daily_profit"
          )}
          value={`$${formatMoney(
            summary.avg_daily_profit
          )}`}
        />

        <Metric
          label={t("avg_ticket")}
          value={`$${formatMoney(
            summary.avg_ticket_value
          )}`}
        />
      </div>

      {/* TOP LISTS */}
      <div
        className="analysis-top-lists"
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 12
        }}
      >
        <ProductList
          title={t("top_revenue")}
          products={topRevenue}
          field="revenue"
        />

        <ProductList
          title={t("top_profit")}
          products={topProfit}
          field="profit"
        />

        <ProductList
          title={t("top_volume")}
          products={topVolume}
          field="units"
        />
      </div>
        </div>
      )}
    </div>
  );
}

// ==============================
// METRIC CARD
// ==============================
function Metric({
  label,
  value
}) {
  return (
    <div
      className="analysis-metric-card"
      style={{
        background:
          COLORS.panel,
        borderRadius: 10,
        padding: "10px 12px",
        minWidth: 0
      }}
    >
      <div
        style={{
          fontSize: 11,
          lineHeight: 1.25,
          color:
            COLORS.textDim
        }}
      >
        {label}
      </div>

      <div
        style={{
          marginTop: 2,
          fontSize: 18,
          lineHeight: 1.2,
          fontWeight: "bold",
          color:
            COLORS.primary
        }}
      >
        {value}
      </div>
    </div>
  );
}

// ==============================
// PRODUCT LIST
// ==============================
function ProductList({
  title,
  products,
  field
}) {
  const { t } =
    useLang();

  return (
    <div
      className="analysis-product-list"
      style={{
        ...card,
        height:
          "clamp(220px, 42vh, 420px)",
        minHeight: 0,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden"
      }}
    >
      <h4
        style={{
          marginTop: 0,
          marginBottom: 10,
          flexShrink: 0
        }}
      >
        {title}
      </h4>

      <div
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
          paddingRight: 3
        }}
      >
        {products.map(
          (product, index) => (
            <div
              key={
                product.product_id ??
                `${product.name}-${index}`
              }
              style={{
                background:
                  COLORS.panelAlt,
                borderRadius: 8,
                padding: 8,
                marginBottom: 6,
                display: "flex",
                justifyContent:
                  "space-between",
                alignItems:
                  "flex-start",
                gap: 12
              }}
            >
              <span
                style={{
                  minWidth: 0,
                  overflowWrap:
                    "anywhere"
                }}
              >
                {product.name}
              </span>

              <span
                style={{
                  color:
                    COLORS.primary,
                  whiteSpace:
                    "nowrap",
                  flexShrink: 0
                }}
              >
                {field === "revenue" ||
                field === "profit"
                  ? `$${Number(
                      product[field] || 0
                    ).toFixed(2)}`
                  : Number(
                      product[field] || 0
                    )}
              </span>
            </div>
          )
        )}

        {products.length === 0 && (
          <div
            style={{
              color:
                COLORS.textDim
            }}
          >
            {t("no_data")}
          </div>
        )}
      </div>
    </div>
  );
}

export default SalesAnalysisPanel;
