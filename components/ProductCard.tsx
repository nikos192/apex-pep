import Link from "next/link";
import { BPC_SINGLE_ID, formatAUD, getProductAvailability, getProductFormat, type Product } from "@/lib/catalog";
import { ProductImage } from "./ProductImage";

export function ProductCard({ product }: { product: Product }) {
  const price = product.salePrice ?? product.regularPrice;
  const available = product.available !== false;

  return (
    <Link
      href={`/peptides/${product.slug}`}
      aria-label={`${product.displayName}, ${getProductFormat(product)}, ${formatAUD(price)}, ${getProductAvailability(product)}`}
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-950 hover:border-blue-400 hover:text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
    >
      <div className="relative aspect-[6/5] overflow-hidden bg-[#e9edf0]">
        <ProductImage src={product.image} alt="" sizes="(max-width: 767px) 47vw, (max-width: 1023px) 31vw, 290px" />
      </div>
      <div className="flex flex-1 flex-col px-3 py-3.5 sm:px-4 sm:py-4">
        <span className={`mb-2 inline-flex items-center gap-1.5 text-xs font-medium ${available ? "text-slate-600" : "text-amber-800"}`}>
          <span aria-hidden="true" className={`h-1.5 w-1.5 shrink-0 rounded-full ${available ? "bg-teal-700" : "bg-amber-600"}`} />
          {getProductAvailability(product)}
        </span>
        <h3 className="text-[1.05rem] font-semibold leading-tight tracking-tight group-hover:text-blue-700 sm:text-xl">{product.displayName}</h3>
        <p className="mt-1 text-[0.8rem] leading-snug text-slate-600 sm:text-sm">{getProductFormat(product)}</p>
        {product.id === BPC_SINGLE_ID && (
          <p className="mt-2 text-xs font-semibold text-blue-700">Second vial 50% off</p>
        )}
        <div className="mt-auto flex items-end justify-between gap-1 pt-3">
          <span className="flex flex-wrap items-baseline gap-x-1.5">
            <strong className="text-base font-bold tabular-nums text-slate-950 sm:text-lg">{formatAUD(price)}</strong>
            {price < product.regularPrice && (
              <del className="text-xs tabular-nums text-slate-600"><span className="sr-only">Was </span>{formatAUD(product.regularPrice)}</del>
            )}
          </span>
          <span aria-hidden="true" className="hidden text-blue-700 sm:inline">↗</span>
        </div>
      </div>
    </Link>
  );
}
