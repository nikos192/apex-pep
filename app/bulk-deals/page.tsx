import Link from "next/link";
import { BULK_PRODUCTS } from "@/lib/catalog";
import { CatalogueGrid } from "@/components/CatalogueGrid";
import { CatalogueHeader } from "@/components/CatalogueHeader";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Bulk catalogue | Apex Labs Australia",
  description: "Compare bulk packs and mixed bundles by vial count, contents and AUD price. View shipping information and request product documentation.",
  path: "/bulk-deals",
});

export default function BulkDealsPage() {
  return (
    <>
      <CatalogueHeader bulk />
      <CatalogueGrid products={BULK_PRODUCTS} />
      <section aria-labelledby="bulk-enquiries" className="border-y border-slate-200 bg-slate-50">
        <div className="container-custom flex flex-wrap items-center justify-between gap-4 py-6">
          <div>
            <h2 id="bulk-enquiries" className="text-xl font-semibold text-slate-950">Bulk stock enquiries</h2>
            <p className="mt-1 text-sm text-slate-600">Shipping for bulk orders can take 1–3 weeks.</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
            <Link href="/contact" className="inline-flex min-h-11 items-center text-blue-700 underline underline-offset-4">Contact Apex Labs</Link>
            <a href="https://t.me/apexlabaus" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-blue-700 underline underline-offset-4">Message on Telegram ↗</a>
          </div>
        </div>
      </section>
    </>
  );
}
