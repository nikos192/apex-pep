import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import { HomeSalePopup } from "@/components/HomeSalePopup";
import { ProductCard } from "@/components/ProductCard";
import FAQSection from "@/components/FAQSection";
import { PRODUCTS } from "@/lib/catalog";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Australian Research Peptide Supplier | Apex Labs Australia",
  description: "Apex Labs Australia supplies single vials and bulk packs for laboratory research. Browse the peptide catalogue, check availability and request a product test report.",
  path: "/",
});

export default function HomePage() {
  const featuredIds = ["reta-10mg", "bpc-157", "ghk-cu-100mg", "tb-500-10mg"];
  const featured = PRODUCTS.filter(product => featuredIds.includes(product.id));
  return (
    <>
      <HeroSection />
      <div className="border-b border-slate-200 bg-white">
        <div className="apex-guide container-custom">
          <Link href="/test-reports" className="apex-guide-link">Test reports <span aria-hidden="true">↗</span></Link>
          <Link href="/shipping" className="apex-guide-link">Shipping <span aria-hidden="true">↗</span></Link>
          <HomeSalePopup />
        </div>
      </div>

      <section aria-labelledby="featured-heading" className="container-custom apex-home-section">
        <div className="apex-section-heading">
          <div>
            <h2 id="featured-heading">Single vials</h2>
            <p>Prices in Australian dollars.</p>
          </div>
          <Link href="/peptides" className="apex-text-link">Full catalogue <span aria-hidden="true">→</span></Link>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3 md:gap-x-5 md:gap-y-8 lg:grid-cols-4">
          {featured.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section aria-labelledby="bulk-heading" className="container-custom">
        <div className="apex-bulk-feature">
          <div className="apex-bulk-copy">
            <h2 id="bulk-heading">Ordering in bulk?</h2>
            <p>Compare 10-vial packs and mixed bundles, with pack contents and AUD pricing listed together.</p>
            <Link href="/bulk-deals" className="apex-inverse-link">Browse bulk packs <span aria-hidden="true">→</span></Link>
          </div>
          <img src="/hero/apex-bulk-vials.webp" width="760" height="490" loading="lazy" alt="A group of Apex BPC-157 vials with matching labels" />
        </div>
      </section>
      <FAQSection />
    </>
  );
}
