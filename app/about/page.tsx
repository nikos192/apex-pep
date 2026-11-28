import Link from "next/link";
import { SupportPage } from "@/components/SupportPage";
import styles from "@/components/SupportPage.module.css";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({ title: "About | Apex Labs Australia", description: "Australian supply of laboratory research materials, product listings and batch documentation enquiries.", path: "/about" });

export default function AboutPage() {
  return (
    <SupportPage title="About Apex Labs Australia" intro="Apex Labs Australia supplies peptides and related materials for laboratory research in Australia.">
      <div className={styles.columns}>
        <div className={styles.body}>
          <section><h2>What we supply</h2><p>The <Link href="/peptides">product catalogue</Link> lists individual vials, combinations and laboratory supplies. Selected compounds are also available in <Link href="/bulk-deals">bulk packs</Link>. Each listing identifies the format and available pack options.</p></section>
          <section><h2>Product documentation</h2><p>If your laboratory needs a test report, use the product listing and any batch number from the label to <Link href="/test-reports">request the available documentation</Link>.</p></section>
        </div>
        <aside className={styles.aside}><h2>Order support</h2><p>For availability, shipping or a question about an order, <Link href="/contact">contact our Australian support team</Link>.</p></aside>
      </div>
    </SupportPage>
  );
}
