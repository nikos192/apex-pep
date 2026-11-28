"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/app/context/CartContext";
import { SITE_NAME } from "@/lib/site";
import { CartDrawer } from "./CartDrawer";
import { SidePanel } from "./SidePanel";
import styles from "./StoreShell.module.css";

const primaryLinks = [
  { href: "/peptides", label: "Catalogue" },
  { href: "/bulk-deals", label: "Bulk packs" },
  { href: "/test-reports", label: "Test reports" },
  { href: "/contact", label: "Contact" },
];

const informationLinks = [
  { href: "/about", label: "About us" },
  { href: "/shipping", label: "Shipping" },
  { href: "/research", label: "Research use" },
  { href: "/customer-reviews", label: "Customer reviews" },
];

export function Header() {
  const { cart, isCartOpen, openCart, closeCart } = useCart();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const count = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  const closeMenu = () => setMenuOpen(false);

  function navLink({ href, label }: { href: string; label: string }) {
    return <Link key={href} href={href} onClick={closeMenu} aria-current={pathname === href ? "page" : undefined}>{label}</Link>;
  }

  return (
    <>
      <a href="#main-content" className={styles.skip}>Skip to content</a>
      <header className={styles.header}>
        <div className={`container-custom ${styles.headerInner}`}>
          <Link href="/" className={styles.brand} aria-label={`${SITE_NAME} home`} translate="no">
            <Image src="/logos/apex-mark.webp" alt="" width={42} height={43} priority />
            <span>Apex Labs<small>Australia</small></span>
          </Link>
          <nav aria-label="Main navigation" className={styles.desktopNav}>{primaryLinks.map(navLink)}</nav>
          <div className={styles.headerActions}>
            <button type="button" className={styles.cartButton} aria-haspopup="dialog" aria-expanded={isCartOpen} aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`} onClick={openCart}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d="M4.5 8.5h15l1 12h-17l1-12Z"/><path d="M8.5 9V6a3.5 3.5 0 0 1 7 0v3"/></svg>
              <span className={styles.cartLabel}>Cart</span><span className={styles.count}>{count}</span>
            </button>
            <button type="button" className={`${styles.iconButton} ${styles.menuButton}`} onClick={() => setMenuOpen(true)} aria-label="Open menu" aria-haspopup="dialog" aria-expanded={menuOpen}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M3 7h18M3 12h18M3 17h18"/></svg>
            </button>
          </div>
        </div>
      </header>
      {menuOpen && (
        <SidePanel id="store-menu" title="Menu" onClose={closeMenu}>
          <nav aria-label="Mobile navigation" className={styles.mobileNav}>
            <div>{primaryLinks.map(navLink)}</div>
            <div className={styles.secondaryNav}>{informationLinks.map(navLink)}</div>
          </nav>
        </SidePanel>
      )}
      {isCartOpen && <CartDrawer onClose={closeCart} />}
    </>
  );
}
