import {
  useCallback,
  useEffect,
  useRef,
  useState
} from "react";
import axios from "axios";
import apiClient from "./apiClient";
import { useLang } from "./LanguageContext";
import Login from "./Login";
import Signup from "./Signup";
import TrialLanding from "./TrialLanding";
import TrialOnboarding from "./TrialOnboarding";
import TrialAdminPanel from "./TrialAdminPanel";
import SyncStatus from "./components/SyncStatus";
import HelpPanel from "./components/HelpPanel";

import ProductPanel from "./components/ProductPanel";
import TicketPanel from "./components/TicketPanel";
import HistoryPanel from "./components/HistoryPanel";
import InventoryReport from "./components/InventoryReport";
import DiagnosticsPanel from "./components/DiagnosticsPanel";
import ProductManagement from "./components/ProductManagement";
import SalesAnalysisPanel from "./components/SalesAnalysisPanel";
import CashPanel from "./components/CashPanel";
import SupplierManagement from "./components/SupplierManagement";
import AgendaPanel from "./components/AgendaPanel";
import OrganizationPanel from "./components/OrganizationPanel";
import TransferPanel from "./components/TransferPanel";
import ReorderCleanupModal from "./components/ReorderCleanupModal";
import ProductMovementOptions from "./components/ProductMovementOptions";
import NegativeStockSalePrompt from "./components/NegativeStockSalePrompt";
import StockVerificationModal from "./components/StockVerificationModal";
import InventorySettings from "./components/InventorySettings";
import {
  defaultInventorySettings, buildVerificationItems,
  inventoryConflict, isStockEvent, assertLocalCounts
} from "./inventoryIntegrity";
// Client management navigation and view
import ClientManagement from "./components/ClientManagement";
import ReceiptModal from "./components/ReceiptModal";
import ComboSelectionModal from "./components/ComboSelectionModal";
import {
  ContextHelpProvider,
  HelpModeToggle
} from "./components/ContextHelp";

import {
  cacheProducts,
  getCachedProducts,
  applyLocalSaleToCatalog,
  applyLocalIntakeToCatalog
} from "./offlineCatalog";
import {
  cacheProductCombos,
  getCachedProductCombos
} from "./productCombos";
import {
  comboSelectionSignature,
  replaceComboLineConfiguration
} from "./comboSales";

import {
  savePendingEvent,
  submitPendingEvent,
  hasEarlierStockEvents,
  migratePendingSalesToEvents,
  PENDING_EVENT_SYNCED_EVENT
} from "./offlineEvents";

import {
  syncPendingEvents
} from "./syncPendingEvents";
import {
  syncSalesLedger
} from "./offlineSalesLedger";

import { offlineDb } from "./offlineDb";

const API =
  "https://vendr-onkr.onrender.com";

const getOrCreateDeviceId = () => {
  let deviceId =
    localStorage.getItem(
      "vendr_device_id"
    );

  if (!deviceId) {
    deviceId =
      crypto.randomUUID?.() ||
      `device-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2)}`;

    localStorage.setItem(
      "vendr_device_id",
      deviceId
    );
  }

  return deviceId;
};

const createIntakeClientEventId = () =>
  crypto.randomUUID?.() ||
  `intake-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2)}`;

const getReplenishedItemsFromEvent =
  event => {
    if (event?.event_type === "intake") {
      return (
        event.payload?.items || []
      ).map(item => ({
        product_id: item.product_id,
        quantity: Number(item.quantity || 0)
      }));
    }

    if (
      event?.event_type ===
      "stock_adjustment"
    ) {
      const countedTotal = Number(
        event.payload?.counted_total
      );
      const expectedStock = Number(
        event.payload?.expected_stock
      );

      let positiveQuantity = 0;

      if (
        Number.isFinite(countedTotal) &&
        Number.isFinite(expectedStock)
      ) {
        positiveQuantity =
          countedTotal - expectedStock;
      } else if (
        event.payload?.direction ===
        "positive"
      ) {
        positiveQuantity = Number(
          event.payload?.quantity || 0
        );
      }

      return positiveQuantity > 0
        ? [{
            product_id:
              event.payload?.product_id,
            quantity: positiveQuantity
          }]
        : [];
    }

    return [];
  };

// Global color system
const COLORS = {
  bg: "#0f1115",
  panel: "#1a1d24",
  panelAlt: "#222733",
  border: "#2f3542",

  text: "#e6edf3",
  textDim: "#9da7b3",

  primary: "#3aa0ff",
  primaryDark: "#1f6feb",

  danger: "#ff5c5c"
};

const getPublicAuthMode = () => {
  const params = new URLSearchParams(window.location.search);
  const pathname =
    window.location.pathname.replace(/\/+$/, "") || "/";

  if (params.has("trial_token")) return "signup";
  if (pathname === "/login") return "login";
  if (pathname === "/signup") return "signup";
  if (pathname === "/trial" || params.has("trial")) return "trial";

  return "trial";
};

const getStoredUser = () => {
  const stored = localStorage.getItem("user");

  if (!stored) return null;

  try {
    return JSON.parse(stored);
  } catch (error) {
    console.error("Unable to load saved user:", error);
    localStorage.removeItem("user");
    return null;
  }
};

function App() {
  // POS client assignment and fiado state are stored per ticket.
  const { t } = useLang();

  const [user, setUser] = useState(getStoredUser);
  const [view, setView] = useState("pos");
  const [mobileNavigationOpen, setMobileNavigationOpen] =
    useState(false);
  const [helpReturnView, setHelpReturnView] =
    useState("pos");
  const [inventoryHelpTarget, setInventoryHelpTarget] =
    useState(null);
  const [authMode, setAuthMode] = useState(getPublicAuthMode);
  const [trialAdminRoute, setTrialAdminRoute] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.has("trial_admin") ||
      window.location.pathname.replace(/\/+$/, "") === "/trial-admin";
  });

  const [tickets, setTickets] = useState(() => {
    const saved = localStorage.getItem("tickets");

    try {
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Unable to load saved tickets:", error);
      return [];
    }
  });

  const [activeTicket, setActiveTicket] = useState(() => {
    const saved = localStorage.getItem("activeTicket");
    return saved ? Number(saved) : null;
  });

  const [catalog, setProducts] = useState([]);
  const [productCombos, setProductCombos] = useState([]);
  const [pendingComboProduct, setPendingComboProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const products = normalizedSearch
    ? catalog.filter(product => [product.name, product.location_code, product.product_id]
        .some(value => String(value ?? "").toLowerCase().includes(normalizedSearch)))
    : catalog;
  const [intakePaid, setIntakePaid] = useState(false);
  const [intakeSuppliers, setIntakeSuppliers] = useState([]);
  const [saleClients, setSaleClients] = useState([]);
  const [agendaIndicator, setAgendaIndicator] =
    useState("green");
  const [transferAttention, setTransferAttention] =
    useState(false);
  const [priorityLowStockCount, setPriorityLowStockCount] =
    useState(0);
  const [organizationAvailability, setOrganizationAvailability] =
    useState({
      available: false,
      organization: null,
      organizationId: null
    });

  const [discountValue, setDiscountValue] = useState(0);
  const [discountType, setDiscountType] = useState("percent");
  const [completedReceipt, setCompletedReceipt] =
    useState(null);
  const [reorderCleanupItems, setReorderCleanupItems] =
    useState([]);
  const [reorderReminderQueue, setReorderReminderQueue] =
    useState([]);
  const [negativeStockSaleQueue, setNegativeStockSaleQueue] =
    useState([]);
  const [
    trialOnboardingLocalSteps,
    setTrialOnboardingLocalSteps
  ] = useState({});
  const [
    trialOnboardingActiveStep,
    setTrialOnboardingActiveStep
  ] = useState(null);

  const storeId = user?.store_id;
  const activeStoreRef = useRef(storeId);
  useEffect(() => { activeStoreRef.current = storeId; }, [storeId]);
  const [inventorySettingsState, setInventorySettingsState] = useState(null);
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [verification, setVerification] = useState(null);
  const [finalizingSale, setFinalizingSale] = useState(false);
  const ticketFinalizing = useRef(false);
  const settingsKey = `vendr_inventory_settings_${storeId}`;
  const settings = inventorySettingsState?.storeId === storeId
    ? inventorySettingsState.settings : defaultInventorySettings;
  const settingsReady = inventorySettingsState?.storeId === storeId;

  const refreshInventorySettings = useCallback(async () => {
    if (!storeId) return null;
    try {
      const response = await apiClient.get("/inventory-settings");
      if (activeStoreRef.current !== storeId) return null;
      localStorage.setItem(settingsKey, JSON.stringify(response.data));
      setInventorySettingsState({ storeId, settings: response.data });
      return response.data;
    } catch {
      if (activeStoreRef.current !== storeId) return null;
      try {
        const cached = JSON.parse(localStorage.getItem(settingsKey));
        if (cached) {
          setInventorySettingsState({ storeId, settings: cached });
          return cached;
        }
      } catch { /* no usable cache */ }
      return null;
    }
  }, [storeId, settingsKey]);

  useEffect(() => {
    if (!storeId) return;
    void Promise.resolve().then(refreshInventorySettings);
    window.addEventListener("online", refreshInventorySettings);
    window.addEventListener("focus", refreshInventorySettings);
    return () => {
      window.removeEventListener("online", refreshInventorySettings);
      window.removeEventListener("focus", refreshInventorySettings);
    };
  }, [storeId, refreshInventorySettings]);

  const updateInventorySettings = async next => {
    setSettingsSaving(true);
    try {
      if (!next) { await refreshInventorySettings(); return; }
      const response = await apiClient.put("/inventory-settings", next);
      if (activeStoreRef.current !== storeId) return;
      localStorage.setItem(settingsKey, JSON.stringify(response.data));
      setInventorySettingsState({ storeId, settings: response.data });
    } catch { alert(t("integrity_settings_online")); }
    finally { setSettingsSaving(false); }
  };
  const trialExpiresAt = user?.trial_expires_at ? new Date(user.trial_expires_at) : null;
  const trialReadOnly = user?.account_type === "trial" && trialExpiresAt && trialExpiresAt.getTime() <= Date.now();
  const trialDaysRemaining = user?.account_type === "trial" && trialExpiresAt
    ? Math.max(0, Math.ceil((trialExpiresAt.getTime() - Date.now()) / 86400000))
    : null;
  const subscriptionStatus = user?.subscription_status;
  const subscriptionPaidThrough = user?.subscription_paid_through
    ? new Date(user.subscription_paid_through)
    : null;
  const subscriptionGraceUntil = user?.subscription_grace_until
    ? new Date(user.subscription_grace_until)
    : null;

  useEffect(() => {
    if (!storeId) return undefined;
    let cancelled = false;

    const refreshAccountStatus = async () => {
      try {
        const response = await apiClient.get("/trial/status");
        if (cancelled) return;
        setUser(current => {
          const updated = { ...current, ...response.data };
          localStorage.setItem("user", JSON.stringify(updated));
          return updated;
        });
      } catch (error) {
        console.warn("Unable to refresh account status:", error);
      }
    };

    refreshAccountStatus();
    window.addEventListener("focus", refreshAccountStatus);
    return () => {
      cancelled = true;
      window.removeEventListener("focus", refreshAccountStatus);
    };
  }, [storeId]);

  const markTrialOnboardingStep = useCallback(
    step => {
      if (user?.account_type !== "trial") {
        return;
      }

      setTrialOnboardingLocalSteps(current => {
        return {
          ...current,
          [step]: true
        };
      });
    },
    [user?.account_type]
  );

  const openHelp = () => {
    if (view !== "help") {
      setHelpReturnView(view);
    }

    setView("help");
  };

  const navigateFromHelp = target => {
    if (!target?.view) {
      return;
    }

    setInventoryHelpTarget(
      target.view === "inventory"
        ? target
        : null
    );
    setView(target.view);
  };

  const queueReorderCleanup = useCallback(
    items => {
      const validItems = (
        Array.isArray(items) ? items : []
      ).filter(item =>
        Number(item?.product_id) > 0 &&
        Number(item?.quantity) > 0
      );

      if (validItems.length === 0) {
        return;
      }

      setReorderCleanupItems(current => {
        const merged = new Map(
          current.map(item => [
            Number(item.product_id),
            {
              product_id:
                Number(item.product_id),
              quantity:
                Number(item.quantity || 0)
            }
          ])
        );

        for (const item of validItems) {
          const productId = Number(
            item.product_id
          );
          const previous = merged.get(
            productId
          );

          merged.set(productId, {
            product_id: productId,
            quantity:
              Number(previous?.quantity || 0) +
              Number(item.quantity)
          });
        }

        return Array.from(merged.values());
      });
    },
    []
  );

  const closeReorderCleanup = useCallback(
    () => {
      setReorderCleanupItems([]);
    },
    []
  );

  const queueReorderReminders = useCallback(
    reminders => {
      const validReminders = (
        Array.isArray(reminders) ? reminders : []
      ).filter(reminder =>
        Number(reminder?.product_id) > 0 &&
        (reminder?.trigger === "lst" ||
          reminder?.trigger === "zero")
      );

      if (validReminders.length === 0) {
        return;
      }

      setReorderReminderQueue(current => {
        const queuedKeys = new Set(
          current.map(item =>
            `${item.product_id}:${item.trigger}`
          )
        );
        const next = [...current];

        for (const reminder of validReminders) {
          const normalized = {
            product_id: Number(reminder.product_id),
            product_name:
              reminder.product_name || "",
            new_stock: Number(reminder.new_stock || 0),
            low_stock_threshold: Number(
              reminder.low_stock_threshold || 0
            ),
            trigger: reminder.trigger
          };
          const key =
            `${normalized.product_id}:${normalized.trigger}`;

          if (!queuedKeys.has(key)) {
            queuedKeys.add(key);
            next.push(normalized);
          }
        }

        return next;
      });
    },
    []
  );

  const closeReorderReminder = useCallback(() => {
    setReorderReminderQueue(current =>
      current.slice(1)
    );
  }, []);

  const queueNegativeStockSale = useCallback(
    (event, responseData) => {
      if (event?.event_type !== "sale") {
        return;
      }

      const itemMap = new Map();

      for (const item of (
        Array.isArray(responseData?.negative_stock_items)
          ? responseData.negative_stock_items
          : []
      )) {
        if (
          Number(item?.product_id) > 0 &&
          Number(item?.new_stock) < 0
        ) {
          itemMap.set(Number(item.product_id), {
            product_id: Number(item.product_id),
            product_name: item.product_name || "",
            new_stock: Number(item.new_stock),
            low_stock_threshold: Number(
              item.low_stock_threshold || 0
            ),
            location_code: item.location_code || ""
          });
        }
      }

      const items = Array.from(itemMap.values());

      if (items.length === 0) {
        return;
      }

      const batchKey = String(
        event.client_event_id ||
        responseData?.client_event_id ||
        responseData?.ticket_id ||
        `${Date.now()}-${Math.random()}`
      );

      setNegativeStockSaleQueue(current => {
        if (current.some(batch => batch.key === batchKey)) {
          return current;
        }

        return [
          ...current,
          {
            key: batchKey,
            ticket_number: responseData?.ticket_number,
            items
          }
        ];
      });
    },
    []
  );

  const closeNegativeStockSale = useCallback(batchKey => {
    setNegativeStockSaleQueue(current =>
      current.filter(batch => batch.key !== batchKey)
    );
  }, []);

  useEffect(() => {
    const handleSynchronizedEvent =
      browserEvent => {
        const syncedEvent =
          browserEvent.detail?.event;

        if (
          !storeId ||
          Number(syncedEvent?.store_id) !==
            Number(storeId)
        ) {
          return;
        }

        queueReorderCleanup(
          getReplenishedItemsFromEvent(
            syncedEvent
          )
        );

        queueReorderReminders(
          browserEvent.detail?.responseData
            ?.reorder_reminders
        );

        queueNegativeStockSale(
          syncedEvent,
          browserEvent.detail?.responseData
        );
      };

    window.addEventListener(
      PENDING_EVENT_SYNCED_EVENT,
      handleSynchronizedEvent
    );

    return () => {
      window.removeEventListener(
        PENDING_EVENT_SYNCED_EVENT,
        handleSynchronizedEvent
      );
    };
  }, [
    storeId,
    queueReorderCleanup,
    queueReorderReminders,
    queueNegativeStockSale
  ]);

  const loadTransferAttention = useCallback(
    async () => {
      if (
        !storeId ||
        !organizationAvailability.organizationId
      ) {
        setTransferAttention(false);
        return;
      }

      let hasPendingLocalDispatch = false;

      try {
        const localPendingCount =
          await offlineDb.pendingEvents
            .where("store_id")
            .equals(storeId)
            .filter(
              event =>
                event.event_type ===
                "transfer_dispatch"
            )
            .count();

        hasPendingLocalDispatch =
          localPendingCount > 0;
      } catch (error) {
        console.warn(
          "Unable to load local transfer status:",
          error
        );
      }

      if (!navigator.onLine) {
        if (hasPendingLocalDispatch) {
          setTransferAttention(true);
        }

        return;
      }

      try {
        const response = await apiClient.get(
          "/transfer-attention"
        );

        setTransferAttention(
          Boolean(
            response.data.has_attention ||
            hasPendingLocalDispatch
          )
        );
      } catch (error) {
        console.warn(
          "Unable to load transfer status:",
          error
        );

        if (hasPendingLocalDispatch) {
          setTransferAttention(true);
        }
      }
    },
    [
      storeId,
      organizationAvailability.organizationId
    ]
  );

  const loadPriorityLowStock = useCallback(
    async () => {
      if (!storeId) {
        setPriorityLowStockCount(0);
        return;
      }

      try {
        const response = await apiClient.get(
          "/low-stock",
          {
            params: {
              store_id: storeId
            }
          }
        );

        setPriorityLowStockCount(
          Number(
            response.data.priority_count || 0
          )
        );
      } catch (error) {
        console.warn(
          "Unable to load priority low-stock status:",
          error
        );
      }
    },
    [storeId]
  );

  useEffect(() => {
    loadPriorityLowStock();
  }, [loadPriorityLowStock, view]);

  // Keep the Transfer navigation indicator current
  // across stores, devices, offline dispatches, and
  // receipt confirmations.
  useEffect(() => {
    if (!storeId) {
      setTransferAttention(false);
      return;
    }

    loadTransferAttention();

    const refreshInterval =
      window.setInterval(
        loadTransferAttention,
        30000
      );

    window.addEventListener(
      "online",
      loadTransferAttention
    );

    const handleVisibilityChange = () => {
      if (
        document.visibilityState ===
        "visible"
      ) {
        loadTransferAttention();
      }
    };

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    return () => {
      window.clearInterval(
        refreshInterval
      );

      window.removeEventListener(
        "online",
        loadTransferAttention
      );

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, [storeId, loadTransferAttention]);

  const updateAgendaIndicator = items => {
    const incompleteItems = (items || []).filter(
      item => !item.is_completed
    );

    if (
      incompleteItems.some(
        item => item.is_overdue
      )
    ) {
      setAgendaIndicator("red");
      return;
    }

    if (incompleteItems.length > 0) {
      setAgendaIndicator("yellow");
      return;
    }

    setAgendaIndicator("green");
  };

  // Keep the Agenda navigation indicator current even
  // while the Agenda view itself is closed.
  useEffect(() => {
    if (!storeId) {
      setAgendaIndicator("green");
      return;
    }

    let cancelled = false;

    const loadAgendaIndicator = async () => {
      const now = new Date();

      const localDate = new Date(
        now.getTime() -
        now.getTimezoneOffset() * 60000
      )
        .toISOString()
        .slice(0, 10);

      try {
        const response = await apiClient.get(
          "/agenda-items",
          {
            params: {
              store_id: storeId,
              start_date: localDate,
              end_date: localDate
            }
          }
        );

        if (cancelled) return;

        updateAgendaIndicator(
          response.data.agenda_items || []
        );
      } catch (error) {
        console.warn(
          "Unable to load Agenda status:",
          error
        );
      }
    };

    loadAgendaIndicator();

    return () => {
      cancelled = true;
    };
  }, [storeId, view]);

  // Only organization-linked stores with an active
  // report credential receive the Organization tab.
  useEffect(() => {
    if (!storeId) {
      setOrganizationAvailability({
        available: false,
        organization: null,
        organizationId: null
      });
      return;
    }

    let cancelled = false;

    const loadOrganizationAvailability = async () => {
      try {
        const response = await apiClient.get(
          "/organization-access/availability"
        );

        if (cancelled) return;

        const organizationId =
          response.data.organization_id ||
          response.data.organization
            ?.organization_id ||
          null;

        setOrganizationAvailability({
          available: Boolean(
            response.data.available
          ),
          organization:
            response.data.organization || null,
          organizationId
        });

        if (!organizationId) {
          setView(previousView =>
            previousView === "transfers"
              ? "pos"
              : previousView
          );
        }
      } catch (error) {
        console.warn(
          "Unable to determine organization availability:",
          error
        );

        if (cancelled) return;

        setOrganizationAvailability({
          available: false,
          organization: null,
          organizationId: null
        });
      }
    };

    loadOrganizationAvailability();

    return () => {
      cancelled = true;
    };
  }, [storeId]);

  const [finalizingIntake, setFinalizingIntake] =
    useState(false);

  const currentTicket = tickets.find(
    ticket => ticket.id === activeTicket
  );

  // -------------------------------------------------
  // INTAKE SUPPLIERS
  // -------------------------------------------------
  useEffect(() => {
    if (!storeId) {
      setIntakeSuppliers([]);
      return;
    }

    const cacheKey =
      `vendr_intake_suppliers_${storeId}`;

    try {
      const cached = localStorage.getItem(cacheKey);

      if (cached) {
        setIntakeSuppliers(JSON.parse(cached));
      }
    } catch (error) {
      console.warn(
        "Unable to load cached intake suppliers:",
        error
      );
    }

    if (view !== "pos" || !navigator.onLine) {
      return;
    }

    let cancelled = false;

    const loadIntakeSuppliers = async () => {
      try {
        const response = await apiClient.get("/suppliers");

        const loadedSuppliers = [
          ...(response.data.suppliers || [])
        ].sort((a, b) =>
          String(a.supplier_name || "").localeCompare(
            String(b.supplier_name || ""),
            undefined,
            { sensitivity: "base" }
          )
        );

        if (cancelled) return;

        setIntakeSuppliers(loadedSuppliers);
        localStorage.setItem(
          cacheKey,
          JSON.stringify(loadedSuppliers)
        );
      } catch (error) {
        console.warn(
          "Unable to refresh intake suppliers:",
          error
        );
      }
    };

    loadIntakeSuppliers();

    return () => {
      cancelled = true;
    };
  }, [storeId, view]);

  // -------------------------------------------------
  // SALE CLIENTS
  // -------------------------------------------------
  useEffect(() => {
    if (!storeId) {
      setSaleClients([]);
      return;
    }

    const cacheKey =
      `vendr_sale_clients_${storeId}`;

    try {
      const cached = localStorage.getItem(cacheKey);

      if (cached) {
        setSaleClients(JSON.parse(cached));
      }
    } catch (error) {
      console.warn(
        "Unable to load cached sale clients:",
        error
      );
    }

    if (view !== "pos" || !navigator.onLine) {
      return;
    }

    let cancelled = false;

    const loadSaleClients = async () => {
      try {
        const response =
          await apiClient.get("/clients");

        const loadedClients = [
          ...(response.data.clients || [])
        ].sort((a, b) =>
          String(a.client_name || "")
            .localeCompare(
              String(b.client_name || ""),
              undefined,
              { sensitivity: "base" }
            )
        );

        if (cancelled) return;

        setSaleClients(loadedClients);

        localStorage.setItem(
          cacheKey,
          JSON.stringify(loadedClients)
        );
      } catch (error) {
        console.warn(
          "Unable to refresh sale clients:",
          error
        );
      }
    };

    loadSaleClients();

    return () => {
      cancelled = true;
    };
  }, [storeId, view]);

  // -------------------------------------------------
  // AUTHENTICATION
  // -------------------------------------------------

  const handleLogout = () => {
  localStorage.removeItem("user");
  localStorage.removeItem(
    "vendr_access_token"
  );
  localStorage.removeItem("tickets");
  localStorage.removeItem(
    "activeTicket"
  );
  sessionStorage.removeItem(
    "vendr_organization_report_token"
  );

  setUser(null);
  setProducts([]);
  setVerification(null);
  setTickets([]);
  setActiveTicket(null);
  setReorderCleanupItems([]);
  setTrialOnboardingLocalSteps({});
  setTrialOnboardingActiveStep(null);
  setAuthMode("login");
  window.history.replaceState({}, document.title, "/login");
};

  useEffect(() => {
    const handlePopState = () => {
      setAuthMode(getPublicAuthMode());
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const navigateAuth = (mode, pathname) => {
    window.history.pushState({}, document.title, pathname);
    setAuthMode(mode);
  };

  const completeAuthentication = authenticatedUser => {
    if (!trialAdminRoute) {
      window.history.replaceState({}, document.title, "/");
    }

    setUser(authenticatedUser);
  };

  // -------------------------------------------------
  // LOCAL TICKET PERSISTENCE
  // -------------------------------------------------

  useEffect(() => {
    localStorage.setItem(
      "tickets",
      JSON.stringify(tickets)
    );
  }, [tickets]);

  useEffect(() => {
    if (activeTicket !== null) {
      localStorage.setItem(
        "activeTicket",
        String(activeTicket)
      );
    } else {
      localStorage.removeItem("activeTicket");
    }
  }, [activeTicket]);

  // -------------------------------------------------
  // PRODUCTS
  // -------------------------------------------------

  const loadProducts = async () => {
    if (!storeId) return;

    try {
      const response =
        await apiClient.get(
          "/products",
          {
            params: {
              store_id: storeId
            }
          }
        );

      const data =
        response.data.products ??
        response.data ??
        [];

      const sorted = [...data].sort(
        (a, b) =>
          a.name.localeCompare(
            b.name,
            undefined,
            {
              sensitivity: "base"
            }
          )
      );

      if (activeStoreRef.current !== storeId) return;
      await cacheProducts(
        storeId,
        sorted
      );
      if (activeStoreRef.current === storeId) setProducts(await getCachedProducts(storeId));
    } catch (error) {
      console.error(
        "PRODUCT LOAD ERROR:",
        error
      );

      try {
        const cached =
          await getCachedProducts(
            storeId
          );

        if (activeStoreRef.current === storeId) setProducts(cached);
      } catch (cacheError) {
        console.error(
          "CACHED PRODUCT LOAD ERROR:",
          cacheError
        );
      }
    }
  };

  const loadProductCombos = async () => {
    if (!storeId) return;

    try {
      const response = await apiClient.get("/product-combos", {
        params: { store_id: storeId }
      });
      const combos = response.data?.combos || [];
      setProductCombos(combos);
      await cacheProductCombos(storeId, combos);
    } catch (error) {
      console.error("COMBO LOAD ERROR:", error);
      setProductCombos(await getCachedProductCombos(storeId));
    }
  };

  useEffect(() => {
    loadProducts();
    loadProductCombos();
  }, [storeId]);

  // -------------------------------------------------
  // PENDING-SALE SYNCHRONIZATION
  // -------------------------------------------------

  useEffect(() => {
  let syncInProgress = false;

  const runSync = async () => {
    /*
     * Do not synchronize without a store,
     * without internet, or while another
     * synchronization attempt is running.
     */
    if (
      !storeId ||
      !navigator.onLine ||
      syncInProgress
    ) {
      return;
    }

    syncInProgress = true;

    try {
      /*
       * Move any legacy pendingSales records into
       * the generic pendingEvents queue.
       */
      const migrated =
        await migratePendingSalesToEvents();

      if (migrated > 0) {
        console.log(
          `Migrated ${migrated} legacy pending event(s).`
        );
      }

      const results =
        await syncPendingEvents(storeId);

      try {
        await syncSalesLedger(storeId);
      } catch (ledgerError) {
        console.warn(
          "SALES LEDGER SYNC UNAVAILABLE. WILL RETRY:",
          ledgerError
        );
      }

      if (results.synced > 0) {
        console.log(
          `Synced ${results.synced} pending event(s).`
        );

        const syncedIds = new Set(
          results.syncedClientEventIds
        );

        /*
         * Remove tickets whose events were
         * successfully synchronized.
         */
        setTickets(previousTickets => {
          const remainingTickets =
            previousTickets.filter(
              ticket =>
                !ticket.client_event_id ||
                !syncedIds.has(
                  ticket.client_event_id
                )
            );

          setActiveTicket(
            previousActiveTicket => {
              const activeStillExists =
                remainingTickets.some(
                  ticket =>
                    ticket.id ===
                    previousActiveTicket
                );

              if (activeStillExists) {
                return previousActiveTicket;
              }

              return remainingTickets.length > 0
                ? remainingTickets[0].id
                : null;
            }
          );

          return remainingTickets;
        });

        await loadProducts();
        await loadPriorityLowStock();
      }

      if (results.failed > 0) {
        console.warn(
          `${results.failed} pending event(s) remain unsynchronized.`
        );
      }
      void refreshInventorySettings();
    } catch (error) {
      /*
       * A failed retry is expected when Render
       * or the network is unavailable. The event
       * remains safely stored for the next attempt.
       */
      if (
        error.code === "ECONNABORTED"
      ) {
        console.warn(
          "PENDING EVENT SYNC TIMED OUT. WILL RETRY."
        );
      } else {
        console.warn(
          "PENDING EVENT SYNC UNAVAILABLE. WILL RETRY:",
          error
        );
      }
    } finally {
      syncInProgress = false;
    }
  };

  /*
   * Attempt synchronization immediately whenever
   * the user/store session is restored.
   */
  runSync();

  /*
   * Retry every 30 seconds. The overlap guard
   * prevents two attempts from running together.
   */
  const retryInterval =
    window.setInterval(
      runSync,
      30000
    );

  /*
   * Retry immediately when the browser detects
   * that internet connectivity has returned.
   */
  window.addEventListener(
    "online",
    runSync
  );

  /*
   * Also retry when the cashier returns to the tab.
   * Browsers often throttle intervals in background
   * tabs, so this avoids waiting for the next cycle.
   */
  const handleVisibilityChange = () => {
    if (
      document.visibilityState ===
      "visible"
    ) {
      runSync();
    }
  };

  document.addEventListener(
    "visibilitychange",
    handleVisibilityChange
  );

  return () => {
    window.clearInterval(
      retryInterval
    );

    window.removeEventListener(
      "online",
      runSync
    );

    document.removeEventListener(
      "visibilitychange",
      handleVisibilityChange
    );
  };
}, [storeId]);

  // -------------------------------------------------
  // TICKETS
  // -------------------------------------------------

  const createTicket = type => {
    const ticket = {
      id: Date.now(),
      type,
      label: "",
      items: [],
      supplier_id: null,
      client_id: null,
      is_credit: false,
      due_date: "",
      credit_limit_warning_acknowledged:
        false
    };

    setTickets(previous => [
      ...previous,
      ticket
    ]);

    setActiveTicket(ticket.id);
  };

  const removeItem = index => {
    setTickets(previous =>
      previous.map(ticket =>
        ticket.id === activeTicket
          ? {
              ...ticket,
              items: ticket.items.filter(
                (_, itemIndex) =>
                  itemIndex !== index
              ),
              credit_limit_warning_acknowledged:
                ticket.type === "sale"
                  ? false
                  : ticket
                      .credit_limit_warning_acknowledged
            }
          : ticket
      )
    );
  };

  const updateItemField = (
    index,
    field,
    value
  ) => {
    setTickets(previous =>
      previous.map(ticket =>
        ticket.id === activeTicket
          ? {
              ...ticket,
              items: ticket.items.map(
                (item, itemIndex) =>
                  itemIndex === index
                    ? {
                        ...item,
                        [field]: value
                      }
                    : item
              ),
              credit_limit_warning_acknowledged:
                ticket.type === "sale"
                  ? false
                  : ticket
                      .credit_limit_warning_acknowledged
            }
          : ticket
      )
    );
  };

  const setIntakeSupplierId = value => {
    const supplierId =
      value === "" || value == null
        ? null
        : Number(value);

    setTickets(previous =>
      previous.map(ticket =>
        ticket.id === activeTicket
          ? {
              ...ticket,
              supplier_id: supplierId
            }
          : ticket
      )
    );
  };

  const updateSaleCreditField = (
    field,
    value
  ) => {
    setTickets(previous =>
      previous.map(ticket =>
        ticket.id === activeTicket
          ? {
              ...ticket,
              [field]: value,
              credit_limit_warning_acknowledged:
                false
            }
          : ticket
      )
    );
  };

  const resetActiveCreditWarning = () => {
    setTickets(previous =>
      previous.map(ticket =>
        ticket.id === activeTicket &&
        ticket.type === "sale"
          ? {
              ...ticket,
              credit_limit_warning_acknowledged:
                false
            }
          : ticket
      )
    );
  };

  const updateSaleDiscountValue = value => {
    setDiscountValue(value);
    resetActiveCreditWarning();
  };

  const updateSaleDiscountType = value => {
    setDiscountType(value);
    resetActiveCreditWarning();
  };

  const cancelTicket = () => {
    const remaining = tickets.filter(
      ticket =>
        ticket.id !== activeTicket
    );

    setTickets(remaining);

    setActiveTicket(
      remaining.length
        ? remaining[0].id
        : null
    );
  };

  const renameTicket = ticketId => {
    const newLabel = prompt(
      t("ticket_name_prompt")
    );

    if (!newLabel) return;

    setTickets(previous =>
      previous.map(ticket =>
        ticket.id === ticketId
          ? {
              ...ticket,
              label: newLabel
            }
          : ticket
      )
    );
  };

  const addResolvedItem = (product, comboData = null) => {
    if (!currentTicket) return;

    const fullProduct =
      catalog.find(
        item =>
          item.product_id ===
          product.product_id
      ) || product;

    const updated = tickets.map(ticket => {
      if (ticket.id !== activeTicket) {
        return ticket;
      }

      const selectionSignature = comboData
        ? comboSelectionSignature(comboData.combo_selections)
        : "";
      const existing =
        ticket.items.find(
          item =>
            item.product_id ===
              fullProduct.product_id &&
            comboSelectionSignature(item.combo_selections) === selectionSignature
        );

      if (existing) {
        return {
          ...ticket,
          credit_limit_warning_acknowledged:
            false,
          items: ticket.items.map(item =>
            item.product_id === fullProduct.product_id &&
            comboSelectionSignature(item.combo_selections) === selectionSignature
              ? {
                  ...item,
                  quantity:
                    Math.max(
                      Number(item.quantity) || 0,
                      0
                    ) + 1
                }
              : item
          )
        };
      }

      return {
        ...ticket,
        credit_limit_warning_acknowledged:
          false,
        items: [
          ...ticket.items,
          {
            product_id:
              fullProduct.product_id,
            name: fullProduct.name,
            quantity: 1,
            cost:
              fullProduct.cost ?? 0,
            price: fullProduct.price,
            ...(comboData || {})
          }
        ]
      };
    });

    setTickets(updated);
  };

  const addItem = product => {
    if (!currentTicket) return;

    const combo = productCombos.find(
      candidate => Number(candidate.product_id) === Number(product.product_id)
    );

    if (!combo) {
      const fullProduct = catalog.find(
        candidate => Number(candidate.product_id) === Number(product.product_id)
      ) || product;
      if (fullProduct.is_combo) {
        alert(t("combo_definition_unavailable"));
        return;
      }
      addResolvedItem(product);
      return;
    }

    if (currentTicket.type !== "sale") {
      alert(t("combo_sale_only"));
      return;
    }

    setPendingComboProduct({ product, combo });
  };

  const editComboItem = (item, index) => {
    const combo = productCombos.find(
      candidate => Number(candidate.product_id) === Number(item.product_id)
    );

    if (!combo) {
      alert(t("combo_definition_unavailable"));
      return;
    }

    setPendingComboProduct({
      product: catalog.find(
        product => Number(product.product_id) === Number(item.product_id)
      ) || item,
      combo,
      editIndex: index,
      initialSelections: item.combo_selections || []
    });
  };

  const replaceComboConfiguration = (index, comboData) => {
    setTickets(previous => previous.map(ticket =>
      ticket.id === activeTicket
        ? {
            ...ticket,
            credit_limit_warning_acknowledged: false,
            items: ticket.items.map((item, itemIndex) =>
              itemIndex === index
                ? replaceComboLineConfiguration(item, comboData)
                : item
            )
          }
        : ticket
    ));
  };

  // -------------------------------------------------
  // FINALIZE SALE
  // -------------------------------------------------

  const checkTicketInventory = async (mode, counts) => {
    if (currentTicket.client_event_id &&
        await offlineDb.pendingEvents.get(currentTicket.client_event_id)) {
      alert(t("integrity_ticket_already_queued"));
      return null;
    }
    let effectiveSettings = settings;
    if (!settingsReady) {
      const loaded = await refreshInventorySettings();
      if (!loaded) {
        alert(t("integrity_settings_online"));
        return null;
      }
      effectiveSettings = loaded;
    }
    const blocked = await offlineDb.pendingEvents.where("store_id").equals(storeId)
      .filter(event => isStockEvent(event) &&
        (event.inventory_reconciliation_pending || ["inventory_conflict", "conflict"].includes(event.status))).count();
    if (blocked) {
      alert(t("integrity_sync_review"));
      return null;
    }
    if (counts !== undefined) return counts;
    if (!(mode === "sale" ? effectiveSettings.block_negative_stock : effectiveSettings.verify_intakes)) return [];
    try {
      if (navigator.onLine) await loadProducts();
      const catalog = await getCachedProducts(storeId);
      const rows = buildVerificationItems(catalog, currentTicket.items, mode);
      if (!rows.length) return [];
      setVerification({ mode, items: rows, ticketId: currentTicket.id, key: crypto.randomUUID() });
      return null;
    } catch {
      alert(t("integrity_catalog_missing"));
      return null;
    }
  };

  const offerInventoryConflict = (error, mode) => {
    if (error?.code === "LOCAL_STOCK_CHANGED") {
      setVerification(null);
      alert(t("stock_changed_recount"));
      return true;
    }
    const conflict = inventoryConflict(error);
    if (!conflict) return false;
    if (navigator.onLine) void loadProducts();
    setVerification({
      mode, items: conflict.items, ticketId: currentTicket.id,
      key: crypto.randomUUID(), conflict: true
    });
    return true;
  };

  const finalizeSale = async (confirmedCounts) => {
    if (ticketFinalizing.current) return;
    if (
      !currentTicket ||
      currentTicket.items.length === 0
    ) {
      return;
    }

    ticketFinalizing.current = true;
    setFinalizingSale(true);
    try {
    const stockCounts = await checkTicketInventory("sale", confirmedCounts);
    if (stockCounts === null) return;

    const subtotal =
      currentTicket.items.reduce(
        (sum, item) =>
          sum +
          Number(item.price) *
            Number(item.quantity),
        0
      );

    const numericDiscount =
      Number(discountValue) || 0;

    const discountAmount =
      discountType === "percent"
        ? subtotal *
          (numericDiscount / 100)
        : numericDiscount;

    const discountedTotal = Math.max(
      subtotal - discountAmount,
      0
    );

    const isCredit = Boolean(
      currentTicket.is_credit
    );

    const clientId =
      currentTicket.client_id == null
        ? null
        : Number(currentTicket.client_id);

    const selectedClient =
      saleClients.find(
        client =>
          Number(client.client_id) ===
          clientId
      ) || null;

    if (isCredit && clientId === null) {
      alert(
        t("fiado_client_required")
      );

      return;
    }

    let creditLimitWarningAcknowledged =
      Boolean(
        currentTicket
          .credit_limit_warning_acknowledged
      );

    if (
      isCredit &&
      selectedClient?.credit_limit != null
    ) {
      const currentBalance = Number(
        selectedClient.outstanding_balance || 0
      );

      const creditLimit = Number(
        selectedClient.credit_limit
      );

      const projectedBalance =
        currentBalance + discountedTotal;

      if (
        projectedBalance > creditLimit &&
        !creditLimitWarningAcknowledged
      ) {
        const warningMessage =
          t("credit_limit_warning")
            .replaceAll(
              "{client}",
              selectedClient.client_name
            )
            .replaceAll(
              "{balance}",
              currentBalance.toFixed(2)
            )
            .replaceAll(
              "{projected}",
              projectedBalance.toFixed(2)
            )
            .replaceAll(
              "{limit}",
              creditLimit.toFixed(2)
            );

        if (!window.confirm(warningMessage)) {
          return;
        }

        creditLimitWarningAcknowledged = true;

        setTickets(previous =>
          previous.map(ticket =>
            ticket.id === activeTicket
              ? {
                  ...ticket,
                  credit_limit_warning_acknowledged:
                    true
                }
              : ticket
          )
        );
      }
    }

    const ratio =
      subtotal > 0
        ? discountedTotal / subtotal
        : 1;

    const items =
      currentTicket.items.map(item => ({
        product_id: item.product_id,
        quantity: Number(item.quantity),
        price:
          Number(item.price) * ratio,
        ...(item.combo_version
          ? {
              combo_version: item.combo_version,
              combo_selections: item.combo_selections
            }
          : {})
      }));

    const clientEventId =
      currentTicket.client_event_id ||
      crypto.randomUUID();

    const clientCreatedAt =
      currentTicket.client_created_at || new Date().toISOString();

    const salePayload = {
      store_id: storeId,
      items,
      stock_counts: stockCounts,
      client_id: clientId,
      is_credit: isCredit,
      due_date:
        isCredit && currentTicket.due_date
          ? currentTicket.due_date
          : null,
      credit_limit_warning_acknowledged:
        creditLimitWarningAcknowledged,
      client_event_id: clientEventId,
      device_id: getOrCreateDeviceId(),
      client_created_at: clientCreatedAt
    };

    const localSaleSnapshot = {
      client_name:
        selectedClient?.client_name || null,
      items: currentTicket.items.map(item => ({
        product_id: item.product_id,
        name: item.name,
        cost: Number(item.cost || 0),
        price: Number(item.price || 0),
        combo_components:
          item.combo_components || []
      }))
    };

    const pendingEvent = {
      client_event_id: clientEventId,
      event_type: "sale",
      store_id: storeId,
      device_id:
        salePayload.device_id,
      client_created_at:
        clientCreatedAt,
      local_snapshot:
        localSaleSnapshot,
      payload: salePayload
    };

    /*
     * Capture the customer-facing sale before the ticket
     * is removed. The original prices are preserved here;
     * the backend receives proportionally discounted prices.
     */
    const receiptSnapshot = {
      storeName:
        user?.store_name || `Store ${storeId}`,
      createdAt: clientCreatedAt,
      clientEventId,
      ticketId: null,
      clientName:
        selectedClient?.client_name || null,
      isCredit,
      dueDate:
        isCredit && currentTicket.due_date
          ? currentTicket.due_date
          : null,
      items: currentTicket.items.map(item => ({
        product_id: item.product_id,
        name: item.name,
        quantity: Number(item.quantity),
        price: Number(item.price),
        combo_components: item.combo_components || []
      })),
      subtotal,
      discountAmount:
        subtotal - discountedTotal,
      total: discountedTotal,
      syncStatus: "pending"
    };

    // Preserve the transaction identity before
    // performing local or network operations.
    setTickets(previous =>
      previous.map(ticket =>
        ticket.id === activeTicket
          ? {
              ...ticket,
              client_event_id:
                clientEventId,
              client_created_at:
                clientCreatedAt
            }
          : ticket
      )
    );

    let saleSavedLocally = false;

    try {
      // Online: validate and commit on the server before decrementing local
      // inventory. An explicit rejection must leave the ticket untouched.
      let responseData = null;
      if (navigator.onLine && !(await hasEarlierStockEvents(pendingEvent))) {
        try {
          responseData = await submitPendingEvent(pendingEvent);
        } catch (error) {
          if (error.response?.status >= 400 && error.response?.status < 500) throw error;
          // Uncertain transport outcome: retain the same idempotency key.
        }
      }
      const saveResult = responseData ? {created: false} :
        await offlineDb.transaction("rw", [offlineDb.pendingEvents, offlineDb.products], async () => {
          if (settings.block_negative_stock || stockCounts.length) {
            assertLocalCounts(await getCachedProducts(storeId), currentTicket.items,
              stockCounts, "sale", settings.block_negative_stock);
          }
          const result = await savePendingEvent(pendingEvent);
          if (result.created) {
            await applyLocalSaleToCatalog(storeId, currentTicket.items, stockCounts, clientCreatedAt);
          }
          return result;
        });

      saleSavedLocally = !responseData;
      markTrialOnboardingStep("sale");

      /*
       * Apply the local inventory change only when
       * this event was newly inserted.
       *
       * If the same ticket is retried or double-clicked,
       * saveResult.created is false and stock must not
       * be reduced locally a second time.
       */
      if (responseData?.status === "accepted") {
        // Keep the cache usable even if the subsequent catalog refresh fails.
        try {
          await applyLocalSaleToCatalog(storeId, currentTicket.items, stockCounts, clientCreatedAt);
        } catch (cacheError) {
          console.warn("Accepted sale cache update failed:", cacheError);
        }
      }
      if (saveResult.created || responseData) {
        try { setProducts(await getCachedProducts(storeId)); }
        catch (cacheError) { console.warn("Catalog read failed:", cacheError); }

        if (isCredit && clientId !== null) {
          setSaleClients(previousClients => {
            const now = new Date();

            const today = new Date(
              now.getTime() -
              now.getTimezoneOffset() * 60000
            )
              .toISOString()
              .slice(0, 10);

            const updatedClients =
              previousClients.map(client =>
                Number(client.client_id) ===
                clientId
                  ? {
                      ...client,
                      outstanding_balance:
                        Number(
                          client
                            .outstanding_balance || 0
                        ) + discountedTotal,
                      has_overdue_balance:
                        Boolean(
                          client
                            .has_overdue_balance
                        ) ||
                        Boolean(
                          currentTicket.due_date &&
                          currentTicket.due_date <
                            today
                        )
                    }
                  : client
              );

            localStorage.setItem(
              `vendr_sale_clients_${storeId}`,
              JSON.stringify(updatedClients)
            );

            return updatedClients;
          });
        }
      }

      setCompletedReceipt({
        ...receiptSnapshot,
        ticketId:
          responseData?.ticket_id ?? null,
        syncStatus: responseData ? "synced" : "pending"
      });

      setTickets(previous =>
        previous.filter(
          ticket =>
            ticket.id !== activeTicket
        )
      );

      setActiveTicket(null);
      setDiscountValue(0);
      setDiscountType("percent");
      setVerification(null);

      if (responseData) {
        try {
          await loadProducts();
          await loadPriorityLowStock();
        } catch (refreshError) {
          console.warn("Accepted sale refresh failed:", refreshError);
        }
      } else {
        alert(t("sale_saved_pending"));
      }

    } catch (error) {
      console.error(
        "SALE ERROR:",
        error
      );

      const serverStatus =
        error.response?.status;

      const serverRejectedSale =
        serverStatus >= 400 &&
        serverStatus < 500;

      if ((serverRejectedSale || error?.code === "LOCAL_STOCK_CHANGED") && !saleSavedLocally) {
        // The transaction was rejected, not queued. A corrected ticket may
        // be submitted with the same ID; cancelling makes no stock change.
        if (serverRejectedSale) {
          setTickets(previous => previous.map(ticket => ticket.id === activeTicket
            ? {...ticket, client_created_at: null} : ticket));
        }
        if (!offerInventoryConflict(error, "sale")) alert(t("sale_save_failed"));
        return;
      }

      if (
        saleSavedLocally &&
        !serverRejectedSale
      ) {
        setCompletedReceipt(receiptSnapshot);

        setTickets(previous =>
          previous.filter(
            ticket =>
              ticket.id !== activeTicket
          )
        );

        setActiveTicket(null);
        setDiscountValue(0);
        setDiscountType("percent");

        alert(
          t("sale_saved_pending")
        );
      } else {
        alert(
          t("sale_save_failed")
        );
      }
    }
    } catch (error) {
      console.error("SALE PREPARATION ERROR:", error);
      alert(t("sale_save_failed"));
    } finally {
      ticketFinalizing.current = false;
      setFinalizingSale(false);
    }
  };

  
  // -------------------------------------------------
  // FINALIZE INTAKE
  // -------------------------------------------------

const finalizeIntake = async (confirmedCounts) => {
  if (ticketFinalizing.current) {
    return;
  }

  if (
    !currentTicket ||
    !Array.isArray(currentTicket.items) ||
    currentTicket.items.length === 0
  ) {
    return;
  }

  if (!storeId) {
    alert(t("intake_failed"));
    return;
  }

  const ticketId = currentTicket.id;

  const items =
    currentTicket.items.map(item => ({
      product_id: item.product_id,
      quantity: Number(item.quantity),
      cost: Number(item.cost),
      price: Number(item.price)
    }));

  const hasInvalidItem =
    items.some(item =>
      !item.product_id ||
      !Number.isFinite(item.quantity) ||
      item.quantity <= 0 ||
      !Number.isFinite(item.cost) ||
      item.cost < 0 ||
      !Number.isFinite(item.price) ||
      item.price < 0
    );

  if (hasInvalidItem) {
    alert(t("intake_failed"));
    return;
  }

  ticketFinalizing.current = true;
  setFinalizingIntake(true);
  try {
  const stockCounts = await checkTicketInventory("intake", confirmedCounts);
  if (stockCounts === null) return;

  /*
   * Reuse an event ID already attached to this ticket.
   * Only create one when the ticket has never been
   * finalized before.
   */
  const clientEventId =
    currentTicket.client_event_id ||
    createIntakeClientEventId();

  const deviceId =
    getOrCreateDeviceId();

  const clientCreatedAt = currentTicket.client_created_at || new Date().toISOString();

  /*
   * Persist the identity on the visible ticket before
   * performing asynchronous work. If the ticket somehow
   * remains visible, another click reuses the same ID.
   */
  setTickets(previous =>
    previous.map(ticket =>
      String(ticket.id) === String(ticketId)
        ? {
            ...ticket,
            client_event_id: clientEventId,
            client_created_at: clientCreatedAt
          }
        : ticket
    )
  );

  const payload = {
    store_id: storeId,
    items,
    stock_counts: stockCounts,
    paid: intakePaid,
    supplier_id:
      currentTicket.supplier_id ?? null,
    client_event_id: clientEventId,
    device_id: deviceId,
    client_created_at: clientCreatedAt
  };

  const pendingEvent = {
    client_event_id: clientEventId,
    event_type: "intake",
    store_id: storeId,
    device_id: deviceId,
    client_created_at: clientCreatedAt,
    payload
  };

  try {
    let synchronized = false;
    let responseData = null;
    if (navigator.onLine && !(await hasEarlierStockEvents(pendingEvent))) {
      try {
        responseData = await submitPendingEvent(pendingEvent);
        synchronized = true;
      } catch (error) {
        if (error.response?.status >= 400 && error.response?.status < 500) throw error;
      }
    }
    if (synchronized) {
      if (responseData?.status === "accepted") {
        try { await applyLocalIntakeToCatalog(storeId, items, stockCounts, clientCreatedAt); }
        catch (cacheError) { console.warn("Accepted intake cache update failed:", cacheError); }
      }
    } else {
      await offlineDb.transaction("rw", [offlineDb.pendingEvents, offlineDb.products], async () => {
        if (settings.verify_intakes || stockCounts.length) {
          assertLocalCounts(await getCachedProducts(storeId), items,
            stockCounts, "intake", settings.verify_intakes);
        }
        const result = await savePendingEvent(pendingEvent);
        if (result.created) await applyLocalIntakeToCatalog(storeId, items, stockCounts, clientCreatedAt);
      });
      try { setProducts(await getCachedProducts(storeId)); }
      catch (cacheError) { console.warn("Catalog read failed:", cacheError); }
    }

    /*
     * Remove the exact ticket that was finalized.
     * String normalization avoids number/string mismatch.
     */
    setTickets(previous =>
      previous.filter(
        ticket =>
          String(ticket.id) !==
          String(ticketId)
      )
    );

    setActiveTicket(previousActive =>
      String(previousActive) ===
      String(ticketId)
        ? null
        : previousActive
    );

    setIntakePaid(false);
    setVerification(null);

    try {
      if (synchronized) {
        await loadProducts();
        await loadPriorityLowStock();
      }
    } catch (refreshError) {
      console.warn(
        "INTAKE PRODUCT REFRESH ERROR:",
        refreshError
      );
    }

    alert(
      synchronized
        ? t("intake_completed")
        : t("intake_saved_pending")
    );
  } catch (error) {
    console.error(
      "INTAKE LOCAL SAVE ERROR:",
      error
    );

    if (error.response?.status >= 400 && error.response?.status < 500) {
      setTickets(previous => previous.map(ticket => ticket.id === ticketId
        ? {...ticket, client_created_at: null} : ticket));
    }
    if (!offerInventoryConflict(error, "intake")) alert(t("intake_failed"));
  }
  } catch (error) {
    console.error("INTAKE PREPARATION ERROR:", error);
    alert(t("intake_failed"));
  } finally {
    ticketFinalizing.current = false;
    setFinalizingIntake(false);
  }
};
  // -------------------------------------------------
  // AUTHENTICATION VIEW
  // -------------------------------------------------

  if (!user) {
    if (authMode === "trial") {
      return (
        <TrialLanding
          onStart={() => navigateAuth("signup", "/signup")}
          onLogin={() => navigateAuth("login", "/login")}
        />
      );
    }

    return authMode === "login" ? (
      <Login
        onLogin={completeAuthentication}
        switchToSignup={() =>
          navigateAuth("signup", "/signup")
        }
      />
    ) : (
      <Signup
        onSignup={completeAuthentication}
        switchToLogin={() =>
          navigateAuth("login", "/login")
        }
      />
    );
  }

  if (!storeId) {
    return (
      <div
        className="app-navigation-scroll"
        style={{
          color: COLORS.text
        }}
      >
        {t("loading")}
      </div>
    );
  }

  if (trialAdminRoute) {
    return (
      <TrialAdminPanel
        onBack={() => {
          window.history.replaceState({}, "", "/");
          setTrialAdminRoute(false);
        }}
      />
    );
  }

// UI
// -------------------------------------------------

  const navigationViews = [
    "pos",
    "agenda",
    "sales",
    "inventory",
    ...(organizationAvailability.organizationId
      ? ["transfers"]
      : []),
    "suppliers",
    "clients",
    "products",
    "analysis",
    ...(organizationAvailability.available
      ? ["organization"]
      : []),
    "diagnostics",
    "cash",
    "integrity_settings"
  ];

  const navigationLabel = navView =>
    t(
      navView === "sales"
        ? "history"
        : navView === "transfers"
          ? "transfer"
          : navView
    ).toUpperCase();

  const navigateTo = navView => {
    setInventoryHelpTarget(null);
    setView(navView);
    setMobileNavigationOpen(false);
  };

  const navigationIndicator = navView => (
    <>
      {navView === "agenda" && (
        <span
          aria-hidden="true"
          className="navigation-status-dot"
          style={{
            background:
              agendaIndicator === "red"
                ? "#ff5c5c"
                : agendaIndicator === "yellow"
                  ? "#f5c542"
                  : "#3ddc84",
            boxShadow:
              `0 0 6px ${
                agendaIndicator === "red"
                  ? "#ff5c5c"
                  : agendaIndicator === "yellow"
                    ? "#f5c542"
                    : "#3ddc84"
              }`
          }}
        />
      )}

      {navView === "transfers" && transferAttention && (
        <span
          aria-hidden="true"
          title={t("transfer_attention")}
          className="navigation-status-dot"
          style={{
            background: "#f5c542",
            boxShadow: "0 0 6px #f5c542"
          }}
        />
      )}

      {navView === "inventory" && priorityLowStockCount > 0 && (
        <span
          aria-hidden="true"
          title={t("priority_low_stock_alert")}
          className="navigation-status-dot"
          style={{
            background: "#ff8c42",
            boxShadow: "0 0 6px #ff8c42"
          }}
        />
      )}
    </>
  );

  return (
    <ContextHelpProvider userId={user.user_id}>
    <div
      className="vendr-app"
      style={{
        fontFamily:
          "system-ui, -apple-system, sans-serif",

        background: COLORS.bg,
        color: COLORS.text,

        width: "100%",
        maxWidth: "100%",

        height: "100dvh",
        minHeight: "100dvh",

        overflowX: "hidden",
        overflowY: "hidden",

        display: "flex",
        flexDirection: "column",

        minWidth: 0,
        boxSizing: "border-box"
      }}
    >
      {user?.account_type === "trial" && (
        <TrialOnboarding
          storeId={storeId}
          onNavigate={setView}
          localCompletedSteps={
            trialOnboardingLocalSteps
          }
          onActiveStepChange={
            setTrialOnboardingActiveStep
          }
        />
      )}
      {/* HEADER */}
      <div
        className="desktop-app-header"
        style={{
          padding: 12,

          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,

          width: "100%",
          minWidth: 0,
          flexShrink: 0,
          boxSizing: "border-box",

          borderBottom:
            `1px solid ${COLORS.border}`
        }}
      >
        <div
          className="app-navigation-buttons"
          style={{
            minWidth: 0,
            overflow: "hidden"
          }}
        >
          <div
            style={{
              fontWeight: 600,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap"
            }}
          >
            {user.store_name ||
              `${t("store")} ${storeId}`}
          </div>

          <SyncStatus storeId={storeId} onSyncComplete={loadProducts}/>
        </div>

        <div
          style={{
            display: "flex",
            gap: 8,
            flex: "0 0 auto"
          }}
        >
          <HelpModeToggle />

          <button
            type="button"
            onClick={openHelp}
            style={{
              background:
                view === "help"
                  ? COLORS.primary
                  : COLORS.panelAlt,
              border: "none",
              color: COLORS.text,
              padding: "6px 10px",
              borderRadius: 6,
              cursor: "pointer",
              whiteSpace: "nowrap"
            }}
          >
            ? {t("help")}
          </button>

          <button
            type="button"
            onClick={handleLogout}
            style={{
              background:
                COLORS.panelAlt,

              border: "none",
              color: COLORS.text,

              padding: "6px 10px",
              borderRadius: 6,
              cursor: "pointer",

              whiteSpace: "nowrap"
            }}
          >
            {t("logout")}
          </button>
        </div>
      </div>

      {/* COMPACT PHONE HEADER */}
      <div className="mobile-app-toolbar">
        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setMobileNavigationOpen(true)}
          aria-label="Open navigation"
          aria-expanded={mobileNavigationOpen}
          aria-controls="mobile-navigation-drawer"
        >
          <span aria-hidden="true">☰</span>
        </button>

        <div className="mobile-toolbar-context">
          <span className="mobile-current-view">
            {view === "help" ? t("help").toUpperCase() : navigationLabel(view)}
          </span>
          <span className="mobile-store-name">
            {user.store_name || `${t("store")} ${storeId}`}
          </span>
        </div>

        <HelpModeToggle compact />
        <SyncStatus storeId={storeId} compact onSyncComplete={loadProducts}/>
      </div>

      {mobileNavigationOpen && (
        <div
          className="mobile-navigation-overlay is-open"
          onMouseDown={event => {
            if (event.target === event.currentTarget) {
              setMobileNavigationOpen(false);
            }
          }}
        >
          <aside
            id="mobile-navigation-drawer"
            className="mobile-navigation-drawer"
            aria-label="VENDR navigation"
          >
          <div className="mobile-drawer-header">
            <div className="mobile-drawer-store">
              {user.store_name || `${t("store")} ${storeId}`}
            </div>
            <SyncStatus storeId={storeId} onSyncComplete={loadProducts}/>
            <button
              type="button"
              className="mobile-drawer-close"
              onClick={() => setMobileNavigationOpen(false)}
              aria-label="Close navigation"
            >
              ×
            </button>
          </div>

          <nav className="mobile-navigation-list">
            {navigationViews.map(navView => (
              <button
                key={navView}
                type="button"
                className={`mobile-navigation-item${view === navView ? " is-active" : ""}`}
                onClick={() => navigateTo(navView)}
              >
                <span className="mobile-navigation-item-label">
                  {navigationIndicator(navView)}
                  {navigationLabel(navView)}
                </span>
              </button>
            ))}
          </nav>

          <div className="mobile-drawer-actions">
            <HelpModeToggle />
            <button
              type="button"
              onClick={() => {
                setMobileNavigationOpen(false);
                openHelp();
              }}
            >
              ? {t("help")}
            </button>
            <button type="button" onClick={handleLogout}>
              {t("logout")}
            </button>
          </div>
          </aside>
        </div>
      )}

      {(user?.account_type === "trial" || ["due_soon", "grace", "past_due", "canceled_active", "canceled"].includes(subscriptionStatus)) && (
        <div style={{
          margin: "10px 12px 0",
          padding: "10px 12px",
          borderRadius: 8,
          border: `1px solid ${(trialReadOnly || ["past_due", "canceled"].includes(subscriptionStatus)) ? "#ef4444" : "#f59e0b"}`,
          color: (trialReadOnly || ["past_due", "canceled"].includes(subscriptionStatus)) ? "#fecaca" : "#fde68a",
          background: (trialReadOnly || ["past_due", "canceled"].includes(subscriptionStatus)) ? "rgba(127, 29, 29, 0.35)" : "rgba(120, 53, 15, 0.28)",
          fontWeight: 700,
        }}>
          {user?.account_type === "trial"
            ? (trialReadOnly
                ? t("trial_banner_read_only")
                : t("trial_banner_days").replace("{days}", String(trialDaysRemaining)))
            : subscriptionStatus === "due_soon"
              ? t("subscription_banner_due_soon").replace("{date}", subscriptionPaidThrough?.toLocaleDateString() || "—")
              : subscriptionStatus === "grace"
                ? t("subscription_banner_grace").replace("{date}", subscriptionGraceUntil?.toLocaleDateString() || "—")
                : subscriptionStatus === "canceled_active"
                  ? t("subscription_banner_canceled").replace("{date}", subscriptionPaidThrough?.toLocaleDateString() || "—")
                  : t("subscription_banner_read_only")}
        </div>
      )}
      {/* NAVIGATION */}
      <div
        className="desktop-navigation-scroll"
        style={{
          width: "100%",
          maxWidth: "100%",
          minWidth: 0,

          overflowX: "auto",
          overflowY: "hidden",

          flexShrink: 0,
          boxSizing: "border-box",

          borderBottom:
            `1px solid ${COLORS.border}`,

          WebkitOverflowScrolling:
            "touch",

          touchAction: "pan-x",
          overscrollBehaviorX:
            "contain",

          scrollbarWidth:
            "thin"
        }}
      >
        <div
          style={{
            display: "flex",

            width: "max-content",
            minWidth: "100%",

            gap: 8,
            padding: "8px 10px",

            boxSizing: "border-box"
          }}
        >
          {navigationViews.map(navView => (
            <button
              className="app-navigation-button"
              key={navView}
              type="button"
              onClick={() => {
                navigateTo(navView);
              }}
              style={{
                background:
                  view === navView
                    ? COLORS.primary
                    : COLORS.panelAlt,

                color: "white",
                border: "none",
                borderRadius: 8,

                padding:
                  "8px 12px",

                cursor:
                  "pointer",

                flex:
                  "0 0 auto",

                whiteSpace:
                  "nowrap"
              }}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6
                }}
              >
                {navigationIndicator(navView)}
                {navigationLabel(navView)}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* POS */}
      {view === "pos" && (
        <div
          className="pos-workspace"
          style={{
            display: "flex",
            flex: 1,
            minHeight: 0,
            overflow: "hidden",
            gap: 12,
            padding: 12
          }}
        >
          <ProductPanel
            products={products}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            addItem={addItem}
            storeId={storeId}
          />

          <TicketPanel
            tickets={tickets}
            activeTicket={activeTicket}
            setActiveTicket={setActiveTicket}
            currentTicket={currentTicket}
            createTicket={createTicket}
            removeItem={removeItem}
            updateItemField={updateItemField}
            editComboItem={editComboItem}
            cancelTicket={cancelTicket}
            renameTicket={renameTicket}
            finalizeSale={() => finalizeSale()}
            finalizeIntake={() => finalizeIntake()}
            finalizingSale={finalizingSale}
            intakePaid={intakePaid}
            setIntakePaid={setIntakePaid}
            intakeSuppliers={intakeSuppliers}
            intakeSupplierId={
              currentTicket?.supplier_id ?? null
            }
            setIntakeSupplierId={setIntakeSupplierId}
            saleClients={saleClients}
            saleClientId={
              currentTicket?.client_id ?? null
            }
            saleIsCredit={Boolean(
              currentTicket?.is_credit
            )}
            saleDueDate={
              currentTicket?.due_date || ""
            }
            updateSaleCreditField={
              updateSaleCreditField
            }
            discountValue={discountValue}
            setDiscountValue={
              updateSaleDiscountValue
            }
            discountType={discountType}
            setDiscountType={
              updateSaleDiscountType
            }
            storeId={storeId}
          />
        </div>
      )}

      {/* HELP */}
      {view === "help" && (
        <HelpPanel
          onBack={() =>
            setView(helpReturnView)
          }
          onNavigate={navigateFromHelp}
        />
      )}

      {/* AGENDA */}
      {view === "agenda" && (
        <AgendaPanel
          storeId={storeId}
          onItemsChanged={
            updateAgendaIndicator
          }
        />
      )}

      {/* HISTORY */}
      {view === "sales" && (
        <HistoryPanel
          storeId={storeId}
          storeName={user?.store_name}
        />
      )}

      {/* INVENTORY */}
      {view === "inventory" && (
        <InventoryReport
          key={[
            inventoryHelpTarget?.inventoryView ||
              "stock",
            inventoryHelpTarget?.lowStockView ||
              "lowstock"
          ].join(":")}
          storeId={storeId}
          initialView={
            inventoryHelpTarget?.inventoryView ||
            "stock"
          }
          initialLowStockView={
            inventoryHelpTarget?.lowStockView ||
            "lowstock"
          }
          priorityLowStockCount={
            priorityLowStockCount
          }
          onPriorityLowStockChanged={
            setPriorityLowStockCount
          }
        />
      )}

      {/* STORE TRANSFERS */}
      {view === "transfers" &&
        organizationAvailability.organizationId && (
        <TransferPanel
          storeId={storeId}
          storeName={user?.store_name}
          onProductsChanged={async () => {
            await loadProducts();
            await loadPriorityLowStock();
          }}
          onTransferStatusChanged={
            loadTransferAttention
          }
          onReplenishmentCompleted={
            queueReorderCleanup
          }
        />
      )}

      {/* DIAGNOSTICS */}
      {view === "diagnostics" && (
        <DiagnosticsPanel
          storeId={storeId}
          onProductsChanged={async () => {
            await loadProducts();
            await loadPriorityLowStock();
          }}
        />
      )}

      {/* PRODUCT MANAGEMENT */}
      {view === "products" && (
        <ProductManagement
          storeId={storeId}
          onCombosChanged={loadProductCombos}
          onboardingActive={
            trialOnboardingActiveStep ===
            "products"
          }
          onProductsChanged={async () => {
            await loadProducts();
            await loadProductCombos();
            markTrialOnboardingStep(
              "products"
            );
          }}
          onReorderReminder={
            queueReorderReminders
          }
        />
      )}

      {view === "integrity_settings" && (
        <InventorySettings settings={settings} onChange={updateInventorySettings}
          saving={settingsSaving} ready={settingsReady}/>
      )}

      {verification && verification.ticketId === currentTicket?.id && (
        <StockVerificationModal key={verification.key} mode={verification.mode}
          items={verification.items} conflict={verification.conflict}
          busy={finalizingSale || finalizingIntake}
          onCancel={() => setVerification(null)}
          onConfirm={counts => verification.mode === "sale"
            ? finalizeSale(counts) : finalizeIntake(counts)}/>
      )}
      {(finalizingSale || finalizingIntake) && !verification && (
        <div className="integrity-overlay" role="status" aria-live="polite">
          <section className="integrity-modal">{t("loading")}</section>
        </div>
      )}

      {/* SUPPLIERS */}
      {view === "suppliers" && (
        <SupplierManagement />
      )}  

      {/* CLIENTS */}
      {view === "clients" && (
        <ClientManagement
          storeId={storeId}
          storeName={
            user?.store_name ||
            `Store ${storeId}`
          }
        />
      )}

      {/* ANALYSIS */}
      {view === "analysis" && (
        <SalesAnalysisPanel
          storeId={storeId}
        />
      )}

      {/* ORGANIZATION REPORTS */}
      {view === "organization" &&
        organizationAvailability.available && (
          <OrganizationPanel
            organization={
              organizationAvailability.organization
            }
            onLocked={() =>
              setView("pos")
            }
          />
        )}

      {/* CASH */}
      {view === "cash" && (
        <CashPanel
          storeId={storeId}
          products={catalog}
          onboardingActive={
            trialOnboardingActiveStep ===
            "cash"
          }
          onRegisterAdjusted={() =>
            markTrialOnboardingStep("cash")
          }
        />
      )}

      <ReceiptModal
        receipt={completedReceipt}
        onClose={() =>
          setCompletedReceipt(null)
        }
      />

      {pendingComboProduct && (
        <ComboSelectionModal
          combo={pendingComboProduct.combo}
          initialSelections={pendingComboProduct.initialSelections}
          editing={Number.isInteger(pendingComboProduct.editIndex)}
          onCancel={() => setPendingComboProduct(null)}
          onConfirm={comboData => {
            if (Number.isInteger(pendingComboProduct.editIndex)) {
              replaceComboConfiguration(
                pendingComboProduct.editIndex,
                comboData
              );
            } else {
              addResolvedItem(pendingComboProduct.product, comboData);
            }
            setPendingComboProduct(null);
          }}
        />
      )}

      {negativeStockSaleQueue.length > 0 && (
        <NegativeStockSalePrompt
          key={negativeStockSaleQueue[0].key}
          storeId={storeId}
          batch={negativeStockSaleQueue[0]}
          onClose={() =>
            closeNegativeStockSale(
              negativeStockSaleQueue[0].key
            )
          }
          onAdjusted={async completed => {
            const resolvedIds = new Set(
              completed
                .filter(item => Number(item.new_stock) >= 0)
                .map(item => Number(item.product_id))
            );

            setProducts(current =>
              current.map(product => {
                const adjustment = completed.find(
                  item => Number(item.product_id) ===
                    Number(product.product_id)
                );

                return adjustment
                  ? {
                      ...product,
                      stock: adjustment.new_stock
                    }
                  : product;
              })
            );

            setNegativeStockSaleQueue(current =>
              current
                .map(batch => ({
                  ...batch,
                  items: batch.items.filter(
                    item => !resolvedIds.has(
                      Number(item.product_id)
                    )
                  )
                }))
                .filter(batch => batch.items.length > 0)
            );

            setReorderReminderQueue(current =>
              current.filter(reminder => {
                const adjustment = completed.find(
                  item => Number(item.product_id) ===
                    Number(reminder.product_id)
                );

                return !adjustment ||
                  Number(adjustment.new_stock) <=
                    Number(reminder.low_stock_threshold || 0);
              })
            );

            if (completed.every(item => item.synchronized)) {
              await loadPriorityLowStock();
            }
          }}
        />
      )}

      {negativeStockSaleQueue.length === 0 &&
        reorderCleanupItems.length > 0 && (
          <ReorderCleanupModal
            storeId={storeId}
            replenishedItems={
              reorderCleanupItems
            }
            onClose={closeReorderCleanup}
          />
        )}

      {negativeStockSaleQueue.length === 0 &&
        reorderCleanupItems.length === 0 &&
        reorderReminderQueue.length > 0 && (
          <ProductMovementOptions
            key={`${reorderReminderQueue[0].product_id}:${reorderReminderQueue[0].trigger}`}
            storeId={storeId}
            product={{
              product_id:
                reorderReminderQueue[0].product_id,
              product:
                reorderReminderQueue[0].product_name,
              current_stock:
                reorderReminderQueue[0].new_stock,
              low_stock_threshold:
                reorderReminderQueue[0]
                  .low_stock_threshold,
              is_active: true
            }}
            initialView="reorder"
            reminderTrigger={
              reorderReminderQueue[0].trigger
            }
            onClose={closeReorderReminder}
          />
        )}
    </div>
    </ContextHelpProvider>
  );
}

export default App;
