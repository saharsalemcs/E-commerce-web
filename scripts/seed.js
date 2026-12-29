// Fills the API with demo data through its own admin endpoints.
// Run with: npm run seed (the API must be running).
// Safe to run again: existing categories, products, zones and coupons are kept.
//
// Product names, descriptions and images come from https://dummyjson.com
// (public demo data). Prices and stock are made up.

import { readFile, writeFile } from "node:fs/promises";

// The API has no endpoint that returns category ids to staff, so the ids of the
// categories created here are remembered for the next run.
const CACHE = new URL("./.seed-categories.json", import.meta.url);

const API_URL = process.env.SEED_API_URL ?? "http://localhost:8000/api/v1";
const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

const PRODUCTS_PER_CATEGORY = 6;
const EGP_PER_USD = 50;

const CATEGORIES = [
  { source: "smartphones", name: "Smartphones" },
  { source: "laptops", name: "Laptops" },
  { source: "mens-shoes", name: "Shoes", sizes: ["41", "42", "43", "44"] },
  { source: "womens-bags", name: "Bags", colors: ["Black", "Brown"] },
  { source: "mens-watches", name: "Watches" },
  { source: "beauty", name: "Beauty" },
  { source: "home-decoration", name: "Home Decor" },
  { source: "sports-accessories", name: "Sports" },
];

const SHIPPING_ZONES = [
  {
    name: "Greater Cairo",
    governorates: ["cairo", "giza", "qalyubia"],
    fee: 5000,
  },
  { name: "Alexandria", governorates: ["alexandria"], fee: 6500 },
  {
    name: "Delta and Canal",
    governorates: [
      "port_said",
      "suez",
      "dakahlia",
      "sharqia",
      "gharbia",
      "monufia",
      "beheira",
      "kafr_el_sheikh",
      "damietta",
      "ismailia",
    ],
    fee: 7500,
  },
  {
    name: "Upper Egypt and remote areas",
    governorates: [
      "faiyum",
      "beni_suef",
      "minya",
      "asyut",
      "sohag",
      "qena",
      "luxor",
      "aswan",
      "red_sea",
      "new_valley",
      "matrouh",
      "north_sinai",
      "south_sinai",
    ],
    fee: 10000,
  },
];

const inOneYear = new Date(
  Date.now() + 365 * 24 * 60 * 60 * 1000,
).toISOString();

const COUPONS = [
  { code: "WELCOME10", type: "percent", value: 10, maxDiscount: 50000 },
  { code: "SAVE100", type: "fixed", value: 10000, minSubtotal: 100000 },
].map((coupon) => ({
  ...coupon,
  startsAt: new Date().toISOString(),
  expiresAt: inOneYear,
}));

let token;

const request = async (path, { method = "GET", body } = {}) => {
  const response = await fetch(API_URL + path, {
    method,
    headers: {
      ...(body && { "Content-Type": "application/json" }),
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });
  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    const details = payload?.details
      ?.map((d) => `${d.field}: ${d.message}`)
      .join("; ");
    const error = new Error(
      `${method} ${path} -> ${response.status} ${payload?.message ?? ""} ${details ?? ""}`,
    );
    error.status = response.status;
    throw error;
  }
  return payload;
};

// 409 means "already there", which is fine on a second run.
const unlessExists = async (promise, label) => {
  try {
    return await promise;
  } catch (error) {
    if (error.status !== 409) throw error;
    console.log(`  skipped ${label}: ${error.message}`);
    return null;
  }
};

const listAll = async (path, key) => {
  const items = [];
  for (let page = 1, pages = 1; page <= pages; page += 1) {
    const { data, meta } = await request(`${path}?limit=100&page=${page}`);
    items.push(...data[key]);
    pages = meta.totalPages;
  }
  return items;
};

const buildVariants = (item, category, index) => {
  const price = Math.max(1, Math.round(item.price * EGP_PER_USD)) * 100;
  const sku = `DEMO-${item.id}`;

  if (category.sizes) {
    return category.sizes.map((size) => ({
      sku: `${sku}-${size}`,
      size,
      price,
    }));
  }
  if (category.colors && index % 2 === 0) {
    return category.colors.map((color) => ({
      sku: `${sku}-${color.toUpperCase()}`,
      color,
      price,
    }));
  }
  return [{ sku, price }];
};

// Every seventh variant is left empty, so "sold out" can be seen in the UI.
let variantCount = 0;

const addStock = async (variant) => {
  variantCount += 1;
  if (variantCount % 7 === 0) return;

  await unlessExists(
    request(`/admin/variants/${variant._id}/stock-adjustments`, {
      method: "POST",
      body: { change: 5 + (variantCount % 20), reason: "initial_stock" },
    }),
    `stock of ${variant.sku}`,
  );
};

const seedCategory = async (category, ids, productTitles) => {
  let categoryId = ids[category.name];

  if (!categoryId) {
    const created = await unlessExists(
      request("/admin/categories", {
        method: "POST",
        body: { name: category.name },
      }),
      category.name,
    );
    if (!created) return;
    categoryId = created.data.category._id;
    ids[category.name] = categoryId;
    await writeFile(CACHE, JSON.stringify(ids, null, 2));
  }

  const source = await fetch(
    `https://dummyjson.com/products/category/${category.source}?limit=${PRODUCTS_PER_CATEGORY}`,
  );
  if (!source.ok) throw new Error(`dummyjson.com replied ${source.status}`);
  const { products } = await source.json();

  console.log(category.name);
  for (const [index, item] of products.entries()) {
    if (productTitles.has(item.title)) continue;

    const created = await unlessExists(
      request("/admin/products", {
        method: "POST",
        body: {
          title: item.title,
          description: item.description,
          categoryId,
          images: item.images.slice(0, 10),
          attributes: item.brand ? [{ name: "Brand", value: item.brand }] : [],
          variants: buildVariants(item, category, index),
        },
      }),
      item.title,
    );
    if (!created) continue;

    for (const variant of created.data.variants) await addStock(variant);
    console.log(`  added ${item.title}`);
  }
};

const main = async () => {
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD are not set.");
  }

  const login = await request("/auth/login", {
    method: "POST",
    body: { email: ADMIN_EMAIL, password: ADMIN_PASSWORD },
  });
  token = login.data.token;

  const products = await listAll("/admin/products", "products");
  const ids = await readFile(CACHE, "utf8").then(JSON.parse, () => ({}));
  for (const { category } of products) {
    if (category) ids[category.name] = category.id;
  }
  const titles = new Set(products.map((p) => p.title));

  for (const category of CATEGORIES) {
    await seedCategory(category, ids, titles);
  }

  console.log("Shipping zones");
  const zones = await listAll("/admin/shipping-zones", "shippingZones");
  for (const zone of SHIPPING_ZONES) {
    if (zones.some((z) => z.name === zone.name)) continue;
    await unlessExists(
      request("/admin/shipping-zones", { method: "POST", body: zone }),
      zone.name,
    );
  }

  console.log("Coupons");
  for (const coupon of COUPONS) {
    await unlessExists(
      request("/admin/coupons", { method: "POST", body: coupon }),
      coupon.code,
    );
  }

  console.log("Done.");
};

main().catch((error) => {
  console.error(error.cause?.message ?? error.message);
  process.exitCode = 1;
});
