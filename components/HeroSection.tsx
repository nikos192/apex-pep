import Link from "next/link";

export default function HeroSection() {
  return (
    <section aria-labelledby="apex-hero-heading" className="apex-hero">
      <div className="apex-hero-copy">
        <h1 id="apex-hero-heading">Australian<br /><span>peptide supply.</span></h1>
        <p>Single vials and bulk packs for laboratory research. We dispatch standard orders from Australia.</p>
        <Link href="/peptides" className="btn-primary">
          Browse the catalogue <span aria-hidden="true">→</span>
        </Link>
      </div>
      <picture className="apex-hero-photo">
        <source media="(max-width: 700px)" srcSet="/hero/apex-vials-mobile.webp" />
        <img
          src="/hero/apex-vials.webp"
          width="1160"
          height="870"
          fetchPriority="high"
          alt="A row of silver-capped vials with the Apex mark"
        />
      </picture>
    </section>
  );
}
