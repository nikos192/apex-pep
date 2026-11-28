import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/AddToCartButton";
import { ProductCard } from "@/components/ProductCard";
import { ProductImage } from "@/components/ProductImage";
import { ProductPackOptions } from "@/components/ProductPackOptions";
import {
  BAC_WATER_BULK_ADDON_PRICE, BAC_WATER_BULK_ID, BPC_SINGLE_ID, BULK_PRODUCTS,
  BULK_PRODUCT_IDS, PRODUCTS, formatAUD, getBpcDiscount, getProduct,
  getProductAvailability, getProductFormat, getRelatedProducts,
} from "@/lib/catalog";
import { createPageMetadata, SITE_URL } from "@/lib/site";

type ProductPageProps = { params: { slug: string } };

export function generateStaticParams() {
  return [...PRODUCTS, ...BULK_PRODUCTS].map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getProduct(params.slug);
  if (!product) return {};
  const label = `${product.displayName} · ${getProductFormat(product)}`;
  return createPageMetadata({
    title: `${label} | Apex Labs Australia`,
    description: `${label}. View pack details, AUD pricing, availability and batch report requests at Apex Labs Australia.`,
    path: `/peptides/${product.slug}`,
    image: product.image || undefined,
    imageAlt: product.image ? label : undefined,
  });
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const price = product.salePrice ?? product.regularPrice;
  const isBulk = BULK_PRODUCT_IDS.includes(product.id);
  const available = product.available !== false;
  const collection = isBulk ? "/bulk-deals" : "/peptides";
  const format = getProductFormat(product);
  const availability = getProductAvailability(product);
  const reportUrl = `/contact?product=${encodeURIComponent(product.slug)}&topic=report`;
  const url = `${SITE_URL}/peptides/${product.slug}`;
  const productLabel = `${product.displayName} · ${format}`;
  const collectionLabel = isBulk ? "Bulk catalogue" : "Product catalogue";
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product", "@id": `${url}#product`, url, name: productLabel, sku: product.id,
        ...(product.image && { image: `${SITE_URL}${product.image}` }),
        offers: {
          "@type": "Offer", url, price, priceCurrency: "AUD",
          availability: `https://schema.org/${available ? "InStock" : "OutOfStock"}`,
          seller: { "@id": `${SITE_URL}/#organisation` },
        },
      },
      {
        "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: collectionLabel, item: `${SITE_URL}${collection}` },
          { "@type": "ListItem", position: 3, name: product.displayName, item: url },
        ],
      },
    ],
  };

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <div className="container-custom">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 py-4 text-xs text-slate-600 sm:py-6">
          <Link href="/" className="hover:underline">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href={collection} className="hover:underline">{collectionLabel}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="font-medium text-slate-800">{product.displayName}</span>
        </nav>

        <section className="grid items-start gap-4 pb-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-x-8 md:gap-y-4 md:pb-14 lg:gap-x-16">
          <div className="md:col-start-2 md:row-start-1 md:pt-2">
            <p className="mb-2 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600">
              <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${available ? "bg-teal-700" : "bg-amber-600"}`} />
              {availability}
            </p>
            <h1 className="text-4xl font-semibold leading-[1.04] tracking-[-.055em] text-slate-950 sm:text-5xl">{product.displayName}</h1>
            <p className="mt-2 text-base font-medium text-slate-600">{format}</p>
            {product.form && <p className="mt-1 text-sm text-slate-600">{product.form}</p>}
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#e9edf0] md:col-start-1 md:row-span-2 md:row-start-1 md:aspect-square">
            <ProductImage src={product.image} alt={`${product.displayName}, ${format}`} sizes="(min-width: 1280px) 580px, (min-width: 768px) 46vw, 92vw" priority />
          </div>
          <div className="md:col-start-2 md:row-start-2">
            <div className="flex flex-wrap items-baseline gap-2">
              <strong className="text-3xl tracking-tight text-slate-950 sm:text-4xl">{formatAUD(price)}</strong>
              <span className="text-xs font-medium text-slate-600">AUD</span>
              {price < product.regularPrice && <del className="text-base text-slate-600"><span className="sr-only">Was </span>{formatAUD(product.regularPrice)}</del>}
            </div>
            {product.vialCount === 10 && <p className="mt-1 text-sm text-slate-600">{formatAUD(price / product.vialCount)} per vial</p>}
            {product.id === BPC_SINGLE_ID && (
              <p className="mt-3 border-l-2 border-blue-700 pl-3 text-sm text-slate-700">
                <strong className="font-semibold text-blue-800">Buy 1, get 1 50% off.</strong>{" "}
                Every pair is {formatAUD(price * 2 - getBpcDiscount(2, price))}.
              </p>
            )}
            {product.id === BAC_WATER_BULK_ID && (
              <p className="mt-3 border-l-2 border-blue-700 pl-3 text-sm text-slate-700">
                {formatAUD(BAC_WATER_BULK_ADDON_PRICE)} per pack when ordered with another bulk product.
              </p>
            )}
            {product.contents && <ul aria-label="Pack contents" className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">{product.contents.map((content) => <li key={content}>{content}</li>)}</ul>}
            <div className="mt-4 border-y border-slate-200 py-4">
              {available ? <AddToCartButton product={product} /> : <p className="text-sm font-medium text-slate-700">This product is currently unavailable to order.</p>}
              <ProductPackOptions product={product} />
            </div>
            <div className="py-3">
              <h2 className="text-base font-semibold text-slate-950">Batch documentation</h2>
              <p className="mt-1 text-sm text-slate-600">Include the lot number from your vial if you have it.</p>
              <Link href={reportUrl} className="inline-flex min-h-11 items-center text-sm font-semibold text-blue-700 underline underline-offset-4">Request a batch report</Link>
            </div>
            <details className="border-t border-slate-200 text-sm text-slate-700">
              <summary className="cursor-pointer py-3 font-semibold text-slate-900">Shipping &amp; handling</summary>
              <p>{isBulk ? "Bulk shipping is $50 within Australia." : "Standard domestic shipping is $20."} Follow the storage and handling information supplied with your batch.</p>
              <Link href="/shipping" className="inline-flex min-h-11 items-center font-semibold text-blue-700 underline">Shipping information</Link>
            </details>
            <p className="border-t border-slate-200 pt-3 text-xs text-slate-600">For laboratory research only. Not for human or veterinary use.</p>
          </div>
        </section>
      </div>

      <section aria-labelledby="other-products" className="border-t border-slate-200 bg-slate-50">
        <div className="container-custom py-8 sm:py-12">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 id="other-products" className="text-2xl font-semibold text-slate-950 sm:text-3xl">More from the catalogue</h2>
            <Link href={collection} className="inline-flex min-h-11 items-center text-sm font-semibold text-blue-700 underline underline-offset-4">View catalogue</Link>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-4 md:gap-x-5">
            {getRelatedProducts(product.slug).map((item) => <ProductCard key={item.id} product={item} />)}
          </div>
        </div>
      </section>
    </div>
  );
}
