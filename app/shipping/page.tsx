import Link from "next/link";
import { SupportPage } from "@/components/SupportPage";
import styles from "@/components/SupportPage.module.css";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({ title: "Shipping | Apex Labs Australia", description: "Australian shipping rates, dispatch estimates, tracking and order support for single and bulk orders.", path: "/shipping" });

export default function ShippingPage() {
  return (
    <SupportPage title="Shipping" intro="Delivery is available within Australia. Checkout shows the shipping charge for your order before you submit it.">
      <div className={styles.columns}>
        <div className={styles.body}>
          <section><h2>Shipping rates</h2>
            <dl className={styles.table}><div><dt>Orders without bulk packs</dt><dd>$20 AUD</dd></div><div><dt>Orders containing a bulk pack or bundle</dt><dd>$50 AUD</dd></div></dl>
            <p>One shipping charge applies per order.</p>
          </section>
          <section><h2>Dispatch and delivery</h2><p>Allow 24–48 hours for order processing. The standard delivery estimate is 3–7 business days. Bulk import shipments can take longer. Check the listing for pack-specific information.</p></section>
          <section><h2>Tracking</h2><p>Tracking details are sent by email on dispatch. If you need an update, include the order number from your confirmation when you <Link href="/contact">contact the team</Link>.</p></section>
        </div>
        <aside className={styles.aside}><h2>Delivery issue?</h2><p>Include your order number and the affected product or pack. The team can use these details to check the shipment.</p><p><Link href="/contact">Contact order support</Link></p></aside>
      </div>
    </SupportPage>
  );
}
