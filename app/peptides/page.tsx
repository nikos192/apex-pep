import { PRODUCTS } from "@/lib/catalog";
import { CatalogueGrid } from "@/components/CatalogueGrid";
import { CatalogueHeader } from "@/components/CatalogueHeader";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Product catalogue | Apex Labs Australia",
  description: "Browse single vials and sets in the Apex Labs Australia catalogue. Compare product strengths, pack sizes, availability and AUD prices.",
  path: "/peptides",
});

export default function PeptidesPage() {
  return (
    <>
      <CatalogueHeader />
      <CatalogueGrid products={PRODUCTS} />
    </>
  );
}
