"use client";

import { useState } from "react";
import { getProductFormat, type Product } from "@/lib/catalog";
import { ProductCard } from "./ProductCard";
import { SortMenu, type CatalogueSort } from "./SortMenu";

export function CatalogueGrid({ products }: { products: Product[] }) {
  const [sort, setSort] = useState<CatalogueSort>("featured");
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const visible = products.filter((p) =>
    `${p.name} ${p.displayName} ${getProductFormat(p)}`.toLowerCase().includes(search)
  );
  if (sort === "name") visible.sort((a, b) => a.displayName.localeCompare(b.displayName));
  if (sort === "price-asc" || sort === "price-desc") {
    const direction = sort === "price-asc" ? 1 : -1;
    visible.sort((a, b) => direction * ((a.salePrice ?? a.regularPrice) - (b.salePrice ?? b.regularPrice)));
  }

  return (
    <section aria-label="Catalogue products" className="container-custom pb-12 sm:pb-16">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-slate-200 py-4">
        <label className="flex min-h-11 w-full items-center gap-2 rounded-md border border-slate-300 px-3 text-slate-500 sm:w-72">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></svg>
          <span className="sr-only">Search products</span>
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name or strength" className="min-h-11 min-w-0 flex-1 bg-transparent text-base text-slate-950 placeholder:text-slate-500" />
        </label>
        <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:flex-row-reverse">
          <p aria-live="polite" className="text-xs text-slate-600 sm:min-w-20 sm:text-right">{visible.length} {visible.length === 1 ? "product" : "products"}</p>
          <SortMenu currentSort={sort} onSortChange={setSort} />
        </div>
      </div>
      {visible.length > 0 ? (
        <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3 md:gap-x-5 md:gap-y-8 lg:grid-cols-4">
          {visible.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <div className="py-12 text-center">
          <p>No products match your search.</p>
          <button type="button" onClick={() => setQuery("")} className="min-h-11 px-2 text-sm font-semibold text-blue-700 underline">Clear search</button>
        </div>
      )}
    </section>
  );
}
