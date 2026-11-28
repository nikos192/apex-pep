"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CartItem } from "@/lib/types";
import { useCart } from "@/app/context/CartContext";
import { BPC_DISCOUNT_LABEL, getBulkProduct, getProduct, getProductDisplayName, getProductFormat } from "@/lib/catalog";
import { formatPrice } from "@/lib/utils";
import { QuantityPicker } from "./QuantityPicker";
import { SidePanel } from "./SidePanel";
import styles from "./StoreShell.module.css";

export function CartDrawer({ onClose }: { onClose: () => void }) {
  const { cart, addItem, removeItem, updateQuantity } = useCart();
  const [removed, setRemoved] = useState<CartItem | null>(null);
  const undoButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (removed) undoButton.current?.focus({ preventScroll: true });
  }, [removed]);

  function remove(item: CartItem) {
    setRemoved(item);
    removeItem(item.productId);
  }
  return (
    <SidePanel id="store-cart" title="Shopping cart" onClose={onClose}>
      {removed && (
        <div className={styles.undo}>
          <span role="status">{removed.name} removed.</span>
          <button type="button" ref={undoButton} onClick={() => { addItem(removed); setRemoved(null); }}>Undo</button>
        </div>
      )}
      {!cart.items.length ? (
        <div className={styles.empty}>
          <p>Your cart is empty.</p>
          <Link className="btn-primary" href="/peptides" onClick={onClose}>Browse catalogue</Link>
        </div>
      ) : (
        <>
          <ul className={styles.cartItems}>
            {cart.items.map((item) => {
              const product = getProduct(item.productId);
              const name = product ? getProductDisplayName(product) : item.name;
              const format = product ? getProductFormat(product) : "";
              const bulk = getBulkProduct(item.productId);
              return (
                <li key={item.id} className={styles.cartItem}>
                  {item.image && <Image className={styles.itemImage} src={item.image} alt="" width={69} height={84}/>}
                  <div className={styles.itemDetails}>
                    <div className={styles.itemTitle}><strong>{name}</strong><span>{formatPrice(item.price * item.quantity)}</span></div>
                    {format && <p>{format}</p>}
                    <p>{formatPrice(item.price)} each</p>
                    <div className={styles.itemActions}>
                      <QuantityPicker quantity={item.quantity} max={100} onQuantityChange={(quantity) => updateQuantity(item.productId, quantity)} label={`Quantity for ${name} ${format}`} />
                      <button type="button" className={styles.remove} onClick={() => remove(item)} aria-label={`Remove ${name} ${format}`}>Remove</button>
                    </div>
                    {bulk && <Link href={`/peptides/${bulk.slug}`} onClick={onClose} className={styles.smallLink}>View 10-vial pack</Link>}
                  </div>
                </li>
              );
            })}
          </ul>
          <div className={styles.cartFooter} aria-live="polite">
            {cart.bpcDiscount > 0 && <div className={styles.saving}><span>{BPC_DISCOUNT_LABEL}</span><span>−{formatPrice(cart.bpcDiscount)}</span></div>}
            {cart.bundleDiscount > 0 && <div className={styles.saving}><span>BAC Water bulk add-on</span><span>−{formatPrice(cart.bundleDiscount)}</span></div>}
            <div className={styles.subtotal}><span>Subtotal</span><strong>{formatPrice(cart.total)}</strong></div>
            <p>AUD. Shipping calculated at checkout.</p>
            <Link href="/checkout" className="btn-primary" onClick={onClose}>Proceed to checkout <span aria-hidden="true">→</span></Link>
            <button type="button" onClick={onClose} className={styles.continue}>Continue shopping</button>
          </div>
        </>
      )}
    </SidePanel>
  );
}
