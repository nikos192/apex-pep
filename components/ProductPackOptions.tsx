import Link from "next/link";
import { BPC_SINGLE_ID, formatAUD, getBpcDiscount, getBulkProduct, type Product } from "@/lib/catalog";

export function ProductPackOptions({ product }: { product: Product }) {
  const bulk = getBulkProduct(product.slug);
  if (!bulk) return null;

  const singlePrice = product.salePrice ?? product.regularPrice;
  const bulkPrice = bulk.salePrice ?? bulk.regularPrice;
  const discount = product.id === BPC_SINGLE_ID ? getBpcDiscount(bulk.vialCount, singlePrice) : 0;
  const singleVialsTotal = singlePrice * bulk.vialCount - discount;
  const savings = Math.round(100 * (1 - bulkPrice / singleVialsTotal));

  return (
    <Link
      href={`/peptides/${bulk.slug}`}
      className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm hover:border-blue-400 sm:px-4"
    >
      <span>
        <span className="block font-semibold text-slate-950">View {bulk.vialCount}-vial pack · {formatAUD(bulkPrice)}</span>
        <span className="mt-1 block text-xs text-slate-600">
          {formatAUD(bulkPrice / bulk.vialCount)} per vial
          {savings > 0 && product.available !== false && ` · Save ${savings}% vs ${bulk.vialCount} single vials`}
        </span>
      </span>
      <span aria-hidden="true" className="shrink-0 text-lg text-blue-700">→</span>
    </Link>
  );
}
