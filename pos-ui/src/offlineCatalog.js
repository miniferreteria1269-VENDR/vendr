import { offlineDb } from "./offlineDb.js";
import { liveQuery } from "dexie";
import { getSaleStockMovements } from "./comboSales.js";
import { applyVerifiedCount, isStockEvent } from "./inventoryIntegrity.js";

const isTruthyFlag = value =>
  value === 1 ||
  value === true ||
  value === "1" ||
  value === "true";

export const cacheProducts = async (
  storeId,
  products
) => {
  if (!storeId || !Array.isArray(products)) {
    return;
  }

  const cachedProducts = products.map(product => ({
    ...product,
    store_id: storeId,
    is_active:
      product.is_active === undefined
        ? 1
        : product.is_active
  }));

  await offlineDb.transaction(
    "rw",
    [offlineDb.products, offlineDb.pendingEvents],
    async () => {
      // A server projection cannot include unsynchronized local mutations.
      // Keep the optimistic catalog until the stock queue has drained.
      const pendingStock = await offlineDb.pendingEvents.where("store_id")
        .equals(storeId).filter(isStockEvent).count();
      if (pendingStock) return;
      await offlineDb.products
        .where("store_id")
        .equals(storeId)
        .delete();

      await offlineDb.products.bulkPut(
        cachedProducts
      );
    }
  );
};

export const getCachedProducts = async storeId => {
  if (!storeId) {
    return [];
  }

  return offlineDb.products
    .where("store_id")
    .equals(storeId)
    .filter(product =>
      product.is_active === undefined ||
      isTruthyFlag(product.is_active)
    )
    .sortBy("name");
};

// Keep POS and other consumers on the same committed, store-scoped catalog.
export const observeCachedProducts = storeId =>
  liveQuery(() => getCachedProducts(storeId));

export const searchCachedProducts = async (
  storeId,
  term
) => {
  const products =
    await getCachedProducts(storeId);

  const normalizedTerm =
    String(term || "")
      .trim()
      .toLowerCase();

  if (!normalizedTerm) {
    return products;
  }

  return products.filter(product =>
    String(product.name || "")
      .toLowerCase()
      .includes(normalizedTerm) ||
    String(product.location_code || "").toLowerCase().includes(normalizedTerm) ||
    String(product.product_id).includes(normalizedTerm)
  );
};

export const applyLocalSaleToCatalog = async (
  storeId,
  items,
  counts = [],
  timestamp = new Date().toISOString()
) => {
  if (!storeId || !Array.isArray(items)) {
    return;
  }

  await offlineDb.transaction(
    "rw",
    offlineDb.products,
    async () => {
      for (const item of getSaleStockMovements(items, true)) {
        const key = [
          storeId,
          item.product_id
        ];

        const product =
          await offlineDb.products.get(key);

        if (!product) throw new Error("Sale product is missing from the local catalog");
        if (!isTruthyFlag(product.tracks_stock)) continue;

        await offlineDb.products.update(
          key,
          applyVerifiedCount(product, Number(item.quantity),
            counts.find(count => Number(count.product_id) === Number(item.product_id)),
            "sale", timestamp)
        );
      }
    }
  );
};

export const applyLocalReturnToCatalog = async (
  storeId,
  items
) => {
  if (!storeId || !Array.isArray(items)) {
    return;
  }

  await offlineDb.transaction(
    "rw",
    offlineDb.products,
    async () => {
      for (const item of items) {
        const key = [
          storeId,
          item.product_id
        ];

        const product =
          await offlineDb.products.get(key);

        if (
          !product ||
          !isTruthyFlag(product.tracks_stock)
        ) {
          continue;
        }

        await offlineDb.products.update(
          key,
          {
            stock:
              Number(product.stock || 0) +
              Number(item.quantity || 0)
          }
        );
      }
    }
  );
};

export const applyLocalIntakeToCatalog = async (
  storeId,
  items,
  counts = [],
  timestamp = new Date().toISOString()
) => {
  if (!storeId || !Array.isArray(items)) {
    return;
  }

  await offlineDb.transaction(
    "rw",
    offlineDb.products,
    async () => {
      for (const item of items) {
        const key = [
          storeId,
          item.product_id
        ];

        const product =
          await offlineDb.products.get(key);

        if (!product) throw new Error("Intake product is missing from the local catalog");

        const updates = {
          cost: Number(item.cost || 0),
          price: Number(item.price || 0)
        };

        Object.assign(updates, applyVerifiedCount(product,
          Number(item.quantity || 0),
          counts.find(count => Number(count.product_id) === Number(item.product_id)),
          "intake", timestamp), {
          cost: Number(item.cost || 0), price: Number(item.price || 0)
        });

        await offlineDb.products.update(
          key,
          updates
        );
      }
    }
  );
};

export const applyLocalStockAdjustmentToCatalog =
  async (
    storeId,
    productId,
    quantity,
    direction
  ) => {
    const numericQuantity =
      Number(quantity);

    if (
      !storeId ||
      !productId ||
      !Number.isFinite(numericQuantity) ||
      numericQuantity <= 0 ||
      !["positive", "negative"].includes(direction)
    ) {
      return;
    }

    const key = [
      storeId,
      productId
    ];

    await offlineDb.transaction(
      "rw",
      offlineDb.products,
      async () => {
        const product =
          await offlineDb.products.get(key);

        if (
          !product ||
          !isTruthyFlag(product.tracks_stock)
        ) {
          return;
        }

        const stockDelta =
          direction === "positive"
            ? numericQuantity
            : -numericQuantity;

        await offlineDb.products.update(
          key,
          {
            stock:
              Number(product.stock || 0) +
              stockDelta
          }
        );
      }
    );
  };

export const applyLocalStockCountToCatalog =
  async (
    storeId,
    productId,
    countedTotal,
    verifiedAt = null
  ) => {
    const numericCountedTotal =
      Number(countedTotal);

    if (
      !storeId ||
      !productId ||
      !Number.isFinite(numericCountedTotal) ||
      numericCountedTotal < 0
    ) {
      return;
    }

    const key = [
      storeId,
      productId
    ];

    await offlineDb.transaction(
      "rw",
      offlineDb.products,
      async () => {
        const product =
          await offlineDb.products.get(key);

        if (
          !product ||
          !isTruthyFlag(product.tracks_stock)
        ) {
          return;
        }

        await offlineDb.products.update(
          key,
          {
            stock: numericCountedTotal,
            ...(verifiedAt ? {last_stock_verified_at: verifiedAt} : {})
          }
        );
      }
    );
  };
