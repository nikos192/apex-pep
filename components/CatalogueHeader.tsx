import Link from "next/link";

export function CatalogueHeader({ bulk = false }: { bulk?: boolean }) {
  return (
    <header className="border-b border-slate-200 bg-[#f2f5f7]">
      <div className="container-custom pt-7 sm:pt-10">
        <nav aria-label="Breadcrumb" className="mb-5 text-xs text-slate-600">
          <Link href="/" className="text-slate-600 hover:underline">Home</Link>
          <span aria-hidden="true" className="mx-2">/</span>Catalogue
        </nav>
        <h1 className="text-4xl font-semibold tracking-[-.055em] text-slate-950 sm:text-5xl lg:text-6xl">
          {bulk ? "Bulk catalogue" : "Product catalogue"}
        </h1>
        <p className="mt-3 max-w-xl text-sm text-slate-700 sm:text-base">
          {bulk ? "Ten-vial packs and mixed bundles. Bulk orders ship for a flat $50 within Australia." : "Browse single vials and sets by compound, strength and availability. Prices are in Australian dollars."}
        </p>
        <nav aria-label="Catalogue collections" className="mt-5 flex gap-5 sm:mt-7">
          {[{ label: "Vials & sets", href: "/peptides", current: !bulk }, { label: "Bulk packs", href: "/bulk-deals", current: bulk }].map((tab) => (
            <Link key={tab.href} href={tab.href} aria-current={tab.current ? "page" : undefined}
              className={`inline-flex min-h-11 items-center border-b-2 text-sm font-semibold ${tab.current ? "border-blue-700 text-blue-700" : "border-transparent text-slate-600 hover:text-blue-700"}`}>
              {tab.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
