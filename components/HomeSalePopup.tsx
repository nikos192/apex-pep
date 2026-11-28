"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BPC_SINGLE_ID, getProduct } from "@/lib/catalog";

const DISMISSED_KEY = "apex-home-sale-reta310-bpc50-dismissed";
const reta = getProduct("retatrutide-30mg");
const bpc = getProduct(BPC_SINGLE_ID);

export function HomeSalePopup() {
  const area = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  function dismiss() {
    setOpen(false);
    try {
      sessionStorage.setItem(DISMISSED_KEY, "1");
    } catch {
      // The offers still open and close when storage is unavailable.
    }
  }

  useEffect(() => {
    // Keep the photograph and catalogue action in view on narrow screens.
    if (!window.matchMedia("(min-width: 701px)").matches) return;
    try {
      setOpen(!sessionStorage.getItem(DISMISSED_KEY));
    } catch {
      setOpen(true);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !area.current?.contains(event.target)) dismiss();
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (area.current?.contains(document.activeElement)) trigger.current?.focus();
      dismiss();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  if (reta?.salePrice == null || !bpc) return null;
  return (
    <div ref={area} className="apex-offers">
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls="apex-home-offers"
        onClick={() => open ? dismiss() : setOpen(true)}
        className="apex-guide-link"
      >
        Vial offers <span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      <section hidden={!open} id="apex-home-offers" aria-labelledby="apex-offer-title" className="apex-offer-popup">
        <div className="flex items-center justify-between gap-3">
          <h2 id="apex-offer-title">Single-vial offers</h2>
          <button
            type="button"
            aria-label="Close sale offers"
            onClick={() => { dismiss(); trigger.current?.focus({ preventScroll: true }); }}
            className="apex-offer-close"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <Link href={`/peptides/${reta.slug}`} onClick={dismiss}>
          <strong>Reta 30 mg</strong>
          <span><b>${reta.salePrice}</b> <del aria-label={`Previously $${reta.regularPrice}`}>${reta.regularPrice}</del></span>
        </Link>
        <Link href={`/peptides/${bpc.slug}`} onClick={dismiss}>
          <strong>BPC-157 10 mg</strong><span>Second vial <b>50% off</b></span>
        </Link>
      </section>
    </div>
  );
}
