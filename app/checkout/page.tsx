"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/app/context/CartContext";
import { useCartActions } from "@/app/hooks/useCartActions";
import { formatPrice } from "@/lib/utils";
import { getOrderPricing, normalizePromoCode, validateOrderPayload } from "@/lib/order";
import type { OrderPayload } from "@/lib/order";
import { BPC_DISCOUNT_LABEL, BULK_PRODUCT_IDS, getProduct } from "@/lib/catalog";

const suggestedProduct = getProduct("bac-water-10ml");

export default function CheckoutPage() {
  const { cart } = useCart();
  const { clearCart, addToCart } = useCartActions();
  const router = useRouter();

  // Form state
  const [formData, setFormData] = useState({
    // Contact
    email: "",
    // Shipping
    firstName: "",
    lastName: "",
    address1: "",
    address2: "",
    suburb: "",
    state: "",
    postcode: "",
    phone: "",
    country: "Australia",
    // Payment & Notes
    shippingOption: "standard",
    promoCode: "",
    note: "",
    acknowledgement: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [apiWarnings, setApiWarnings] = useState<string[]>([]);

  const SHIPPING_COST = 20;
  const BULK_SHIPPING_COST = 50;

  // Calculate totals
  const { subtotal, bpcDiscount, bundleDiscount } = cart;
  const hasBulkItem = cart.items.some((item) => BULK_PRODUCT_IDS.includes(item.productId));
  const baseShippingCost = hasBulkItem ? BULK_SHIPPING_COST : SHIPPING_COST;
  const shippingCost = formData.shippingOption === "standard" ? baseShippingCost : 0;
  const promoCode = normalizePromoCode(formData.promoCode);
  const { promoPercent, promoDiscount, total } = getOrderPricing({
    subtotal,
    shippingCost,
    promoCode,
    bundleDiscount,
    bpcDiscount,
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = type === "checkbox" ? (e.target as HTMLInputElement).checked : undefined;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    setIsLoading(true);

    try {
      // Validate acknowledgement
      if (!formData.acknowledgement) {
        setErrors({ acknowledgement: "You must acknowledge the research use disclaimer" });
        setIsLoading(false);
        return;
      }

      // Build order payload
      const orderPayload: OrderPayload = {
        email: formData.email,
        shipping: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          address1: formData.address1,
          address2: formData.address2,
          suburb: formData.suburb,
          state: formData.state,
          postcode: formData.postcode,
          phone: formData.phone,
          country: formData.country,
        },
        note: formData.note,
        ...(promoCode && { promoCode }),
        ...(promoPercent > 0 && { promoPercent, promoDiscount }),
        ...(bpcDiscount > 0 && { bpcDiscount }),
        ...(bundleDiscount > 0 && {
          bundleDiscount,
          bundleDiscountLabel: "BAC Water bulk add-on",
        }),
        paymentMethod: "Direct bank transfer",
        shippingCost,
        items: cart.items,
        subtotal,
        total,
      };

      // Validate order payload
      const validation = validateOrderPayload(orderPayload);
      if (!validation.valid) {
        setErrors({
          form: validation.errors.join("; "),
        });
        setIsLoading(false);
        return;
      }

      // Submit order to API
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderPayload),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setSubmitError(result.error || "Failed to process order");
        setIsLoading(false);
        return;
      }

      // Save order (and any API warnings) to localStorage for confirmation page
      const orderData = {
        orderNumber: result.orderNumber,
        createdAt: result.createdAt,
        ...orderPayload,
        warnings: result.warnings || [],
      };
      localStorage.setItem("lastOrder", JSON.stringify(orderData));

      // Clear cart and redirect
      clearCart();
      router.push(`/order-confirmation?order=${result.orderNumber}`);
    } catch (error) {
      console.error("Order submission error:", error);
      setSubmitError("An unexpected error occurred. Please try again.");
      setIsLoading(false);
    }
  };

  if (cart.items.length === 0) {
    return (
      <div className="w-full">
        <div className="section-padding container-custom text-center">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">
            Your cart is empty
          </h1>
          <p className="text-slate-600 mb-8">
            Please add some peptides before checking out.
          </p>
          <Link href="/peptides" className="btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Header */}
      <div className="border-b border-slate-200 bg-slate-50">
        <div className="container-custom py-8 md:py-12">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Checkout</h1>
          <p className="text-slate-600 mt-2 text-sm md:text-base">
            Review your order and complete your purchase
          </p>
        </div>
      </div>

      {/* Checkout Section */}
      <section className="section-padding container-custom">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Left Column - Order Content */}
          <div className="lg:col-span-2 space-y-6 lg:space-y-8">
            {/* Global Error Message */}
            {submitError && (
              <div role="alert" className="bg-red-50 border border-red-200 rounded-lg p-3 md:p-4 text-red-700 text-sm md:text-base">
                {submitError}
              </div>
            )}

            {/* API Warnings (visible alert) */}
            {apiWarnings && apiWarnings.length > 0 && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-amber-900">
                <h3 className="font-semibold mb-1">Notice</h3>
                <ul className="list-disc pl-5 text-sm mb-3">
                  {apiWarnings.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      try {
                        const stored = localStorage.getItem("lastOrder");
                        const parsed = stored ? JSON.parse(stored) : null;
                        if (parsed?.orderNumber) {
                          clearCart();
                          router.push(`/order-confirmation?order=${parsed.orderNumber}`);
                          return;
                        }
                      } catch (err) {
                        // fallback
                      }
                      clearCart();
                      router.push(`/order-confirmation`);
                    }}
                    className="btn-primary"
                  >
                    Continue to Confirmation
                  </button>
                </div>
              </div>
            )}

            {/* Order Summary */}
            <div className="bg-white border border-slate-200 rounded-lg p-4 md:p-8">
              <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-4 md:mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 md:space-y-6">
                {cart.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 md:gap-4 border-b border-slate-100 pb-4 md:pb-6 last:border-0 last:pb-0"
                  >
                    <div className="h-20 w-20 md:h-24 md:w-24 flex-shrink-0 overflow-hidden rounded-lg border border-slate-200">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={96}
                          height={96}
                          className="w-full h-full object-cover bg-slate-50"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-blue-900 text-white text-[10px] font-bold tracking-wider text-center px-1 leading-tight">
                          {item.name}
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="break-words font-semibold text-slate-900 text-sm md:text-base">
                        {item.name}
                      </h3>
                      <p className="text-slate-600 text-xs md:text-sm mt-1">
                        Qty: {item.quantity}
                      </p>
                    </div>

                    <div className="text-right flex-shrink-0">
                      <p className="font-semibold text-slate-900 text-sm md:text-base">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                      <p className="text-slate-500 text-xs md:text-sm">
                        {formatPrice(item.price)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Important Notice */}
            <div className="border border-amber-200 bg-amber-50 rounded-lg p-4 md:p-6">
              <h3 className="font-semibold text-amber-900 mb-2 text-sm md:text-base">
                Research use
              </h3>
              <p className="text-sm text-amber-900">
                For laboratory research only. Not for human consumption. Follow the storage and handling instructions supplied with your order.
              </p>
            </div>

            {/* Contact Information */}
            <div className="bg-white border border-slate-200 rounded-lg p-4 md:p-8">
              <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-4 md:mb-6">
                Contact Information
              </h2>

              <div className="space-y-4">
                <div>
                  <label htmlFor="checkout-email" className="block text-xs md:text-sm font-medium text-slate-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="checkout-email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    className={`input-field ${errors.email ? "border-red-500" : ""}`}
                    disabled={isLoading}
                    required
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Shipping Details */}
            <div className="bg-white border border-slate-200 rounded-lg p-4 md:p-8">
              <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-4 md:mb-6">
                Shipping Address
              </h2>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                  <div>
                    <label htmlFor="checkout-firstName" className="block text-xs md:text-sm font-medium text-slate-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      id="checkout-firstName"
                      name="firstName"
                      autoComplete="given-name"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="John"
                      className={`input-field ${errors.firstName ? "border-red-500" : ""}`}
                      disabled={isLoading}
                      required
                    />
                    {errors.firstName && (
                      <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="checkout-lastName" className="block text-xs md:text-sm font-medium text-slate-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      id="checkout-lastName"
                      name="lastName"
                      autoComplete="family-name"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="Doe"
                      className={`input-field ${errors.lastName ? "border-red-500" : ""}`}
                      disabled={isLoading}
                      required
                    />
                    {errors.lastName && (
                      <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="checkout-address1" className="block text-xs md:text-sm font-medium text-slate-700 mb-2">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    id="checkout-address1"
                    name="address1"
                    autoComplete="address-line1"
                    value={formData.address1}
                    onChange={handleInputChange}
                    placeholder="123 Main Street"
                    className={`input-field ${errors.address1 ? "border-red-500" : ""}`}
                    disabled={isLoading}
                    required
                  />
                  {errors.address1 && (
                    <p className="text-red-500 text-xs mt-1">{errors.address1}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="checkout-address2" className="block text-xs md:text-sm font-medium text-slate-700 mb-2">
                    Apartment, suite, etc. (optional)
                  </label>
                  <input
                    type="text"
                    id="checkout-address2"
                    name="address2"
                    autoComplete="address-line2"
                    value={formData.address2}
                    onChange={handleInputChange}
                    placeholder="Apt 4B"
                    className="input-field"
                    disabled={isLoading}
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
                  <div>
                    <label htmlFor="checkout-suburb" className="block text-xs md:text-sm font-medium text-slate-700 mb-2">
                      Suburb *
                    </label>
                    <input
                      type="text"
                      id="checkout-suburb"
                      name="suburb"
                      autoComplete="address-level2"
                      value={formData.suburb}
                      onChange={handleInputChange}
                      placeholder="Sydney"
                      className={`input-field ${errors.suburb ? "border-red-500" : ""}`}
                      disabled={isLoading}
                      required
                    />
                    {errors.suburb && (
                      <p className="text-red-500 text-xs mt-1">{errors.suburb}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="checkout-state" className="block text-xs md:text-sm font-medium text-slate-700 mb-2">
                      State *
                    </label>
                    <input
                      type="text"
                      id="checkout-state"
                      name="state"
                      autoComplete="address-level1"
                      value={formData.state}
                      onChange={handleInputChange}
                      placeholder="NSW"
                      className={`input-field ${errors.state ? "border-red-500" : ""}`}
                      disabled={isLoading}
                      required
                    />
                    {errors.state && (
                      <p className="text-red-500 text-xs mt-1">{errors.state}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="checkout-postcode" className="block text-xs md:text-sm font-medium text-slate-700 mb-2">
                      Postcode *
                    </label>
                    <input
                      type="text"
                      id="checkout-postcode"
                      name="postcode"
                      inputMode="numeric"
                      autoComplete="postal-code"
                      value={formData.postcode}
                      onChange={handleInputChange}
                      placeholder="2000"
                      className={`input-field ${errors.postcode ? "border-red-500" : ""}`}
                      disabled={isLoading}
                      required
                    />
                    {errors.postcode && (
                      <p className="text-red-500 text-xs mt-1">{errors.postcode}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="checkout-phone" className="block text-xs md:text-sm font-medium text-slate-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="checkout-phone"
                    name="phone"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+61 2 XXXX XXXX"
                    className={`input-field ${errors.phone ? "border-red-500" : ""}`}
                    disabled={isLoading}
                    required
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Shipping Options */}
            <div className="bg-white border border-slate-200 rounded-lg p-4 md:p-8">
              <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-4 md:mb-6">
                Shipping Method
              </h2>

              <div className="p-3 md:p-4 border border-slate-200 rounded-lg bg-slate-50">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-slate-900 text-sm md:text-base">
                      Standard Shipping
                    </p>
                    <p className="text-xs md:text-sm text-slate-600 mt-1">
                      Australia-wide delivery
                    </p>
                  </div>
                  <span className="font-semibold text-slate-900 text-sm md:text-base flex-shrink-0">
                    ${baseShippingCost}
                  </span>
                </div>
              </div>
            </div>

            {/* Payment Information */}
            <div className="bg-white border border-slate-200 rounded-lg p-4 md:p-8">
              <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-4 md:mb-6">
                Payment Method
              </h2>

              <div className="p-3 md:p-4 border border-blue-200 bg-blue-50 rounded-lg">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded border-2 border-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-slate-900 text-sm md:text-base">
                      Direct Bank Transfer
                    </p>
                    <p className="text-xs md:text-sm text-slate-600 mt-1">
                      You will receive bank transfer details via email after order confirmation
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Promo Code */}
            <div className="bg-white border border-slate-200 rounded-lg p-4 md:p-8">
              <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-4 md:mb-6">
                Promo Code
              </h2>

              <input
                type="text"
                aria-label="Promo code"
                spellCheck={false}
                name="promoCode"
                value={formData.promoCode}
                onChange={handleInputChange}
                placeholder="Enter promo code (optional)"
                className="input-field"
                disabled={isLoading}
              />
              <p className="text-xs text-slate-600 mt-2">
                If you have a promotional or discount code, enter it here. It will be recorded with your order.
              </p>
              {promoCode && promoPercent > 0 ? (
                <p className="text-sm text-green-700 mt-2">Promo applied: {Math.round(promoPercent * 100)}% off — {formatPrice(promoDiscount)} discount</p>
              ) : promoCode ? (
                <p className="text-sm text-red-700 mt-2">Invalid promo code</p>
              ) : null}
            </div>

            {/* Order Notes */}
            <div className="bg-white border border-slate-200 rounded-lg p-4 md:p-8">
              <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-4 md:mb-6">
                Order Notes
              </h2>

              <textarea
                aria-label="Order notes"
                name="note"
                value={formData.note}
                onChange={handleInputChange}
                placeholder="Add any special instructions or notes here (optional)"
                className="input-field"
                rows={3}
                disabled={isLoading}
              />
            </div>

            {/* Acknowledgement */}
            <div className="bg-white border border-slate-200 rounded-lg p-4 md:p-8">
              <label className="flex items-start gap-3">
                <input
                  type="checkbox"
                  name="acknowledgement"
                  checked={formData.acknowledgement}
                  onChange={handleInputChange}
                  className="mt-1 flex-shrink-0"
                  disabled={isLoading}
                  required
                />
                <span className="text-xs md:text-sm text-slate-600 leading-relaxed">
                  I acknowledge that these products are for research purposes
                  only and not for human consumption. I understand the storage
                  and handling requirements and will comply with all applicable
                  laws and regulations. I also confirm that I am authorised to
                  receive these products in my location.
                </span>
              </label>
              {errors.acknowledgement && (
                <p className="text-red-500 text-xs mt-2">
                  {errors.acknowledgement}
                </p>
              )}
            </div>

            {/* Submit Buttons */}
            <div className="flex flex-col gap-3 md:gap-4">
              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base py-3 md:py-4"
              >
                {isLoading ? "Processing…" : "Complete Order"}
              </button>

              <Link href="/peptides" className="btn-secondary w-full text-center block text-sm md:text-base py-3 md:py-4">
                Continue Shopping
              </Link>
            </div>
          </div>

          {/* Right column */}
          <aside className="min-w-0 space-y-5 lg:self-start lg:sticky lg:top-24">
            {/* Suggested Product */}
            {suggestedProduct && suggestedProduct.available !== false && (
            <div className="bg-white border border-slate-200 rounded-lg p-4 md:p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-3">Suggested</h2>
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-lg overflow-hidden bg-slate-50 border border-slate-200 flex-shrink-0">
                  <Image
                    src={suggestedProduct.image}
                    alt=""
                    width={64}
                    height={64}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-slate-900">{suggestedProduct.name}</div>
                  <div className="text-xs text-slate-600">Single vial</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-slate-900 mb-2">{formatPrice(suggestedProduct.salePrice ?? suggestedProduct.regularPrice)}</div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => addToCart({ ...suggestedProduct, price: suggestedProduct.salePrice ?? suggestedProduct.regularPrice })}
                      className="btn-primary text-xs py-2 px-3"
                    >
                      Add
                    </button>
                    <Link href="/peptides/bac-water-10ml" className="btn-secondary text-xs py-2 px-3">
                      View
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            )}

            <div className="bg-white border border-slate-200 rounded-lg p-4 md:p-6">
              <h3 className="text-lg md:text-xl font-semibold text-slate-900 mb-4 md:mb-6">
                Order Total
              </h3>

              <div className="space-y-2 md:space-y-3 mb-4 md:mb-6 pb-4 md:pb-6 border-b border-slate-200">
                <div className="flex justify-between text-xs md:text-sm text-slate-600">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>

                {bundleDiscount > 0 && (
                  <div className="flex justify-between text-xs md:text-sm text-emerald-700">
                    <span>BAC Water bulk add-on</span>
                    <span className="font-semibold">-{formatPrice(bundleDiscount)}</span>
                  </div>
                )}
                {bpcDiscount > 0 && (
                  <div className="flex justify-between gap-2 text-xs md:text-sm text-emerald-700">
                    <span>{BPC_DISCOUNT_LABEL}</span>
                    <span className="font-semibold">-{formatPrice(bpcDiscount)}</span>
                  </div>
                )}

                <div className="flex justify-between text-xs md:text-sm text-slate-600">
                  <span>Shipping</span>
                  <span className="font-semibold text-slate-900">
                    ${shippingCost}
                  </span>
                </div>
                {promoDiscount > 0 && (
                  <div className="flex justify-between text-xs md:text-sm text-slate-600">
                    <span>Discount</span>
                    <span className="font-semibold text-slate-900">-{formatPrice(promoDiscount)}</span>
                  </div>
                )}
              </div>

              <div className="flex justify-between items-baseline">
                <span className="text-slate-600 text-sm">Total</span>
                <span className="text-2xl md:text-3xl font-bold text-blue-600">
                  {formatPrice(total)}
                </span>
              </div>

              <p className="text-xs text-slate-500 text-center mt-4 md:mt-6">
                All prices in AUD. Bank transfer instructions will be sent to
                your email.
              </p>
            </div>
          </aside>
        </form>
      </section>
    </div>
  );
}
