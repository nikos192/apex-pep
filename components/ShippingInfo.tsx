import Link from "next/link";

export function ShippingInfo({ hideDomestic = false }: { hideDomestic?: boolean } = {}) {
  return (
    <div className="space-y-3 text-sm leading-relaxed text-slate-700">
      <p>{hideDomestic ? "Orders containing bulk products have a $50 shipping charge within Australia." : "Australian delivery is $20 for standard orders or $50 when a bulk product is included."} Tracking details are emailed on dispatch.</p>
      <p>For storage and handling, use the information supplied with the product. <Link href="/shipping" className="font-medium text-blue-700 underline underline-offset-4">Shipping details</Link></p>
    </div>
  );
}
