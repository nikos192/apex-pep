export interface Product {
  id: string;
  name: string;
  slug: string;
  displayName: string;
  image: string;
  strength: string;
  form?: "Lyophilised powder" | "Liquid" | "Powder" | "Powder and liquid";
  vialCount: number;
  regularPrice: number;
  salePrice?: number;
  available?: boolean;
  badge?: "Delayed" | "Coming Soon";
  contents?: string[];
}

export const BPC_SINGLE_ID = "bpc-157";
export const BPC_DISCOUNT_LABEL = "BPC-157 · Second vial 50% off";

export function getBpcDiscount(quantity: number, unitPrice: number): number {
  const halfPriceInCents = Math.round(unitPrice * 100 / 2);
  return Math.floor(quantity / 2) * halfPriceInCents / 100;
}

export const PRODUCTS: Product[] = [
  {
    id: "reta-10mg",
    name: "Retatrutide 10MG",
    slug: "reta-10mg",
    displayName: "Retatrutide",
    image: "/images/catalogue/reta-10mg.webp",
    strength: "10 mg",
    form: "Lyophilised powder",
    vialCount: 1,
    regularPrice: 155,
    salePrice: 145,
  },
  {
    id: BPC_SINGLE_ID,
    name: "BPC-157",
    slug: "bpc-157",
    displayName: "BPC-157",
    image: "/images/catalogue/bpc-157.webp",
    strength: "10 mg",
    form: "Lyophilised powder",
    vialCount: 1,
    regularPrice: 100,
    salePrice: 90,
  },
  {
    id: "bac-water-10ml",
    name: "BAC Water 10ML",
    slug: "bac-water-10ml",
    displayName: "BAC Water",
    image: "/images/catalogue/bac-water.webp",
    strength: "10 mL",
    form: "Liquid",
    vialCount: 1,
    regularPrice: 40,
    salePrice: 30,
  },
  {
    id: "bac-water-3ml",
    name: "BAC Water 3ML",
    slug: "bac-water-3ml",
    displayName: "BAC Water",
    image: "/images/catalogue/bac-water.webp",
    strength: "3 mL",
    form: "Liquid",
    vialCount: 1,
    regularPrice: 30,
    salePrice: 20,
  },
  {
    id: "cjc-ipa",
    name: "CJC+IPA",
    slug: "cjc-ipa",
    displayName: "CJC + IPA",
    image: "/images/catalogue/cjc-ipa.webp",
    strength: "10 mg",
    form: "Lyophilised powder",
    vialCount: 1,
    regularPrice: 160,
    salePrice: 150,
  },
  {
    id: "ghk-cu-50mg",
    name: "GHK-CU 50MG",
    slug: "ghk-cu-50mg",
    displayName: "GHK-Cu",
    image: "/images/catalogue/ghk-cu-50mg.webp",
    strength: "50 mg",
    form: "Lyophilised powder",
    vialCount: 1,
    regularPrice: 115,
    salePrice: 100,
  },
  {
    id: "ghk-cu-100mg",
    name: "GHK-CU 100MG",
    slug: "ghk-cu-100mg",
    displayName: "GHK-Cu",
    image: "/images/catalogue/ghk-cu-100mg.webp",
    strength: "100 mg",
    form: "Lyophilised powder",
    vialCount: 1,
    regularPrice: 150,
    salePrice: 135,
  },
  {
    id: "mt-1",
    name: "MT 1",
    slug: "mt-1",
    displayName: "MT-1",
    image: "/images/catalogue/mt-1.webp",
    strength: "10 mg",
    form: "Lyophilised powder",
    vialCount: 1,
    regularPrice: 100,
    salePrice: 90,
  },
  {
    id: "mt-2-10mg",
    name: "MT-2 10MG",
    slug: "mt-2-10mg",
    displayName: "MT-2",
    image: "/images/catalogue/mt-2-10mg.webp",
    strength: "10 mg",
    form: "Lyophilised powder",
    vialCount: 1,
    regularPrice: 90,
    salePrice: 75,
  },
  {
    id: "semax-11mg",
    name: "SEMAX 11MG",
    slug: "semax-11mg",
    displayName: "Semax",
    image: "/images/catalogue/semax-11mg.webp",
    strength: "11 mg",
    form: "Lyophilised powder",
    vialCount: 1,
    regularPrice: 130,
    salePrice: 95,
  },
  {
    id: "tb-500-10mg",
    name: "TB-500 10MG",
    slug: "tb-500-10mg",
    displayName: "TB-500",
    image: "/images/catalogue/tb-500-10mg.webp",
    strength: "10 mg",
    form: "Lyophilised powder",
    vialCount: 1,
    regularPrice: 130,
    salePrice: 120,
  },
  {
    id: "neuromax-stack",
    name: "NeuroMax Stack — Selank + Semax",
    slug: "neuromax-stack",
    displayName: "NeuroMax Stack — Selank + Semax",
    image: "/images/catalogue/neuromax-stack.webp",
    strength: "10 mg + 11 mg",
    vialCount: 2,
    regularPrice: 170,
    salePrice: 115,
    contents: ["1 × Selank 10 mg", "1 × Semax 11 mg"],
  },
  {
    id: "retatrutide-30mg",
    name: "Retatrutide 30MG",
    slug: "retatrutide-30mg",
    displayName: "Retatrutide",
    image: "/images/catalogue/retatrutide-30mg.webp",
    strength: "30 mg",
    form: "Lyophilised powder",
    vialCount: 1,
    regularPrice: 400,
    salePrice: 310,
  },
  {
    id: "tesa-10mg",
    name: "TESA 10MG",
    slug: "tesa-10mg",
    displayName: "TESA",
    image: "/images/catalogue/tesa-10mg.webp",
    strength: "10 mg",
    vialCount: 1,
    regularPrice: 120,
    salePrice: 90,
    available: false,
    badge: "Delayed",
  },
  {
    id: "klow-70mg",
    name: "KLOW 70MG",
    slug: "klow-70mg",
    displayName: "KLOW",
    image: "/images/catalogue/klow-70mg.webp",
    strength: "70 mg",
    vialCount: 1,
    regularPrice: 175,
    salePrice: 130,
    available: false,
    badge: "Delayed",
  },
  {
    id: "nad-plus-500mg",
    name: "NAD+ 500MG",
    slug: "nad-plus-500mg",
    displayName: "NAD+",
    image: "",
    strength: "500 mg",
    form: "Powder",
    vialCount: 1,
    regularPrice: 110,
    available: false,
    badge: "Coming Soon",
  },
];

export const BULK_PRODUCTS: Product[] = [
  {
    id: "bpc-157-bulk-10",
    name: "BPC-157 Bulk (10-pack)",
    slug: "bpc-157-bulk-10",
    displayName: "BPC-157",
    image: "/images/catalogue/bpc-157-bulk-10.webp",
    strength: "10 mg",
    form: "Lyophilised powder",
    vialCount: 10,
    regularPrice: 800,
    salePrice: 520,
  },
  {
    id: "ghk-cu-bulk-10",
    name: "GHK-CU Bulk (10-pack)",
    slug: "ghk-cu-bulk-10",
    displayName: "GHK-Cu",
    image: "/images/catalogue/ghk-cu-bulk-10.webp",
    strength: "100 mg",
    form: "Lyophilised powder",
    vialCount: 10,
    regularPrice: 910,
    salePrice: 600,
  },
  {
    id: "reta-bulk-10",
    name: "Retatrutide (RETA) Bulk (10-pack)",
    slug: "reta-bulk-10",
    displayName: "Retatrutide",
    image: "/images/catalogue/reta-bulk-10.webp",
    strength: "10 mg",
    form: "Lyophilised powder",
    vialCount: 10,
    regularPrice: 890,
    salePrice: 590,
  },
  {
    id: "cjc-ipa-bulk-10",
    name: "CJC + IPA Bulk (10-pack)",
    slug: "cjc-ipa-bulk-10",
    displayName: "CJC + IPA",
    image: "/images/catalogue/cjc-ipa-bulk-10.webp",
    strength: "10 mg",
    form: "Lyophilised powder",
    vialCount: 10,
    regularPrice: 600,
    salePrice: 450,
  },
  {
    id: "mots-c-bulk-10",
    name: "MOTS-C Bulk (10-pack)",
    slug: "mots-c-bulk-10",
    displayName: "MOTS-C",
    image: "/images/catalogue/mots-c-bulk-10.webp",
    strength: "10 mg",
    form: "Lyophilised powder",
    vialCount: 10,
    regularPrice: 450,
    salePrice: 320,
  },
  {
    id: "tesa-bulk-10",
    name: "TESA Bulk (10-pack)",
    slug: "tesa-bulk-10",
    displayName: "TESA",
    image: "/images/catalogue/tesa-bulk-10.webp",
    strength: "10 mg",
    form: "Lyophilised powder",
    vialCount: 10,
    regularPrice: 850,
    salePrice: 590,
  },
  {
    id: "bac-water-bulk-10",
    name: "BAC Water Bulk (10-pack)",
    slug: "bac-water-bulk-10",
    displayName: "BAC Water",
    image: "/images/catalogue/bac-water-bulk-10.webp",
    strength: "",
    form: "Liquid",
    vialCount: 10,
    regularPrice: 250,
  },
  {
    id: "bulk-mega-deal",
    name: "Bulk Mega Deal — GHK + RETA + BAC",
    slug: "bulk-mega-deal",
    displayName: "Bulk Mega Deal — GHK-Cu + RETA + BAC Water",
    image: "/images/catalogue/bulk-mega-deal.webp",
    strength: "",
    form: "Powder and liquid",
    vialCount: 30,
    regularPrice: 1750,
    salePrice: 999,
    contents: ["10 × GHK-Cu 100 mg", "10 × Retatrutide 10 mg", "10 × BAC Water"],
  },
];

export const BULK_PRODUCT_IDS = BULK_PRODUCTS.map((p) => p.id);
export const BAC_WATER_BULK_ID = "bac-water-bulk-10";
export const BAC_WATER_BULK_ADDON_PRICE = 90;

export function getProduct(slug: string): Product | undefined {
  return [...PRODUCTS, ...BULK_PRODUCTS].find((p) => p.slug === slug);
}

export function getBulkProduct(slug: string): Product | undefined {
  const bulkSlugs: Record<string, string> = {
    "bpc-157": "bpc-157-bulk-10",
    "ghk-cu-100mg": "ghk-cu-bulk-10",
    "reta-10mg": "reta-bulk-10",
    "cjc-ipa": "cjc-ipa-bulk-10",
    "tesa-10mg": "tesa-bulk-10",
  };

  return BULK_PRODUCTS.find((product) => product.slug === bulkSlugs[slug]);
}

export function getRelatedProducts(excludeSlug: string, count: number = 4): Product[] {
  const collection = BULK_PRODUCT_IDS.includes(excludeSlug) ? BULK_PRODUCTS : PRODUCTS;
  return collection.filter((product) => product.slug !== excludeSlug && product.available !== false).slice(0, count);
}

export function formatAUD(price: number): string {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
  }).format(price);
}

export function getProductDisplayName(product: Product): string {
  return product.displayName;
}

export function getProductFormat(product: Product): string {
  const pack = product.vialCount === 1 ? "1 vial" : `${product.vialCount} vials`;
  if (!product.strength) return pack;
  const measure = product.vialCount === 10 ? `${product.strength} per vial` : product.strength;
  return `${measure} · ${pack}`;
}

export function getProductAvailability(product: Product): string {
  return product.available === false ? product.badge ?? "Unavailable" : "Available";
}
