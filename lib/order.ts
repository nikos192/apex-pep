import {
  BAC_WATER_BULK_ADDON_PRICE,
  BAC_WATER_BULK_ID,
  BPC_SINGLE_ID,
  BULK_PRODUCT_IDS,
  getBpcDiscount,
  getProduct,
  getProductDisplayName,
  getProductFormat,
} from "./catalog";

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  email: string;
  address1: string;
  address2?: string;
  suburb: string;
  state: string;
  postcode: string;
  phone?: string;
  country: string;
}

export interface OrderPayload {
  email: string;
  shipping: ShippingAddress;
  note: string;
  promoCode?: string;
  promoPercent?: number;
  promoDiscount?: number;
  bundleDiscount?: number;
  bundleDiscountLabel?: string;
  bpcDiscount?: number;
  paymentMethod: "Direct bank transfer";
  shippingCost: number;
  items: CartItem[];
  subtotal: number;
  total: number;
}

export interface OrderResponse {
  success: boolean;
  orderNumber?: string;
  createdAt?: string;
  error?: string;
}

/**
 * Generate unique order number in format: APL-YYYYMMDD-ABCDE
 */
export function generateOrderNumber(): string {
  // Return a simple 5-digit numeric order number (10000-99999)
  const num = Math.floor(10000 + Math.random() * 90000);
  return String(num).padStart(5, "0");
}

/**
 * Format AUD currency
 */
export function formatAUD(amount: number): string {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
  }).format(amount);
}

export const VALID_PROMOS: Record<string, number> = {
  TAMA: 0.1,
  YAS: 0.1,
  SYDO: 0.1,
  BLAKE: 0.1,
  ALISHA: 0.1,
  "TAMA FAMILY": 0.2,
  NIKOS: 0.1,
  MARCH: 0.1,
  SARAH: 0.1,
  PEPPER: 0.1,
  WELCOME: 0.1,
  COAST: 0.1,
  COACH10: 0.1,
  PEPTIDEHUB: 0.1,
  RECURRING10: 0.1,
  KIKI: 0.1,
  GC10: 0.1,
  KOOPER10: 0.1,
};

export function normalizePromoCode(promoCode?: string): string {
  return (promoCode || "").trim().toUpperCase();
}

export function getCartPricing(cartItems: CartItem[]) {
  const items = cartItems.map((item) => {
    const product = getProduct(item.productId);
    if (!product) return item;
    return {
      ...item,
      name: `${getProductDisplayName(product)} · ${getProductFormat(product)}`,
      image: product.image,
      price: product.salePrice ?? product.regularPrice,
    };
  });
  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const bpcItems = items.filter((item) => item.productId === BPC_SINGLE_ID);
  const bpcQuantity = bpcItems.reduce((sum, item) => sum + item.quantity, 0);
  const bpcDiscount = getBpcDiscount(bpcQuantity, bpcItems[0]?.price ?? 0);

  const hasQualifyingBulkItem = items.some(
    (item) => item.productId !== BAC_WATER_BULK_ID && BULK_PRODUCT_IDS.includes(item.productId)
  );
  const waterItems = items.filter((item) => item.productId === BAC_WATER_BULK_ID);
  const bundleDiscount = hasQualifyingBulkItem ? waterItems.reduce((sum, item) => {
    const savingPerPack = Math.max(0, item.price - BAC_WATER_BULK_ADDON_PRICE);
    return sum + savingPerPack * item.quantity;
  }, 0) : 0;

  return {
    items,
    subtotal,
    bpcDiscount,
    bundleDiscount,
    total: subtotal - bpcDiscount - bundleDiscount,
  };
}

export function getOrderPricing({
  subtotal,
  shippingCost,
  promoCode,
  bundleDiscount = 0,
  bpcDiscount = 0,
}: {
  subtotal: number;
  shippingCost: number;
  promoCode?: string;
  bundleDiscount?: number;
  bpcDiscount?: number;
}) {
  const normalizedPromoCode = normalizePromoCode(promoCode);
  const promoPercent = VALID_PROMOS[normalizedPromoCode] || 0;
  const subtotalAfterOffers = Math.max(0, subtotal - bundleDiscount - bpcDiscount);
  const promoDiscount = Math.round(subtotalAfterOffers * promoPercent * 100) / 100;
  const discountedSubtotal = Math.max(0, subtotalAfterOffers - promoDiscount);

  return {
    normalizedPromoCode,
    promoPercent,
    promoDiscount,
    bundleDiscount,
    bpcDiscount,
    discountedSubtotal,
    total: discountedSubtotal + shippingCost,
  };
}

export function normalizeOrderPayload(payload: OrderPayload): OrderPayload {
  const {
    promoCode: _promoCode,
    promoPercent: _promoPercent,
    promoDiscount: _promoDiscount,
    bpcDiscount: _bpcDiscount,
    bundleDiscount: _bundleDiscount,
    bundleDiscountLabel: _bundleDiscountLabel,
    total: _total,
    ...rest
  } = payload;
  const cart = getCartPricing(payload.items);
  const pricing = getOrderPricing({
    ...cart,
    shippingCost: payload.shippingCost,
    promoCode: payload.promoCode,
  });

  return {
    ...rest,
    items: cart.items,
    subtotal: cart.subtotal,
    ...(cart.bpcDiscount > 0 && { bpcDiscount: cart.bpcDiscount }),
    ...(cart.bundleDiscount > 0 && {
      bundleDiscount: cart.bundleDiscount,
      bundleDiscountLabel: "BAC Water bulk add-on",
    }),
    ...(pricing.normalizedPromoCode && { promoCode: pricing.normalizedPromoCode }),
    ...(pricing.promoPercent > 0 && {
      promoPercent: pricing.promoPercent,
      promoDiscount: pricing.promoDiscount,
    }),
    total: pricing.total,
  };
}

/**
 * Validate order payload
 */
export function validateOrderPayload(payload: OrderPayload): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (!payload.email || !payload.email.includes("@")) {
    errors.push("Valid email is required");
  }

  if (!payload.shipping.firstName?.trim()) {
    errors.push("First name is required");
  }

  if (!payload.shipping.lastName?.trim()) {
    errors.push("Last name is required");
  }

  if (!payload.shipping.address1?.trim()) {
    errors.push("Address is required");
  }

  if (!payload.shipping.suburb?.trim()) {
    errors.push("Suburb is required");
  }

  if (!payload.shipping.state?.trim()) {
    errors.push("State is required");
  }

  if (!payload.shipping.postcode?.trim()) {
    errors.push("Postcode is required");
  }

  if (!Array.isArray(payload.items) || payload.items.length === 0) {
    errors.push("Cart cannot be empty");
  } else {
    for (const item of payload.items) {
      const product = getProduct(item?.productId);
      if (!product) {
        errors.push("A product in your cart is no longer in the catalogue.");
        continue;
      }
      if (!Number.isSafeInteger(item.quantity) || item.quantity < 1) {
        errors.push(`Please choose a whole quantity of at least one for ${product.name}.`);
      }
      if (product.available === false) {
        errors.push(
          product.badge === "Delayed"
            ? `${product.name} is currently delayed and cannot be ordered.`
            : `${product.name} is coming soon and cannot be ordered.`
        );
      }
    }
  }

  if (!payload.paymentMethod) {
    errors.push("Payment method is required");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
