"use client";

import { useState } from "react";
import { useCartActions } from "@/app/hooks/useCartActions";
import type { Product } from "@/lib/catalog";
import { QuantityPicker } from "./QuantityPicker";

export function AddToCartButton({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart, openCart } = useCartActions();

  function handleAdd() {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.salePrice ?? product.regularPrice,
      image: product.image,
    }, quantity);
    openCart();
  }

  return (
    <div className="flex flex-wrap items-end gap-3">
      <div>
        <span className="mb-1.5 block text-xs font-semibold text-slate-700">Quantity</span>
        <QuantityPicker quantity={quantity} onQuantityChange={setQuantity} max={100} />
      </div>
      <button
        type="button"
        onClick={handleAdd}
        className="min-h-12 min-w-32 flex-1 rounded-lg bg-blue-700 px-4 text-sm font-semibold text-white hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
      >
        Add to cart
      </button>
    </div>
  );
}
