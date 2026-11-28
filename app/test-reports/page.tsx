import Link from "next/link";
import { SupportPage } from "@/components/SupportPage";
import styles from "@/components/SupportPage.module.css";
import { BULK_PRODUCTS, PRODUCTS, getProductDisplayName, getProductFormat } from "@/lib/catalog";
import { SITE_TELEGRAM, createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Product test reports | Apex Labs Australia",
  description: "Request batch documentation for a catalogue product from Apex Labs Australia. Include the product, strength, pack and any batch or order reference.",
  path: "/test-reports",
});

export default function TestReportsPage() {
  return (
    <SupportPage title="Product test reports" intro="Choose a product to request the testing documentation available for its batch.">
      <div className={styles.columns}>
        <section className={styles.body}>
          <h2>Request a report</h2>
          <p>Start with the catalogue listing that matches the vial or pack. You can add a batch number and an order reference in the enquiry form.</p>
          <form action="/contact" method="get" className={styles.reportForm}>
            <input type="hidden" name="topic" value="report" />
            <label className={styles.selectLabel} htmlFor="report-product">Product and pack</label>
            <select id="report-product" className={styles.reportSelect} name="product" defaultValue="" required>
              <option value="" disabled>Select a product</option>
              {([["Single products and stacks", PRODUCTS], ["Bulk packs and bundles", BULK_PRODUCTS]] as const).map(([group, products]) => (
                <optgroup label={group} key={group}>{products.map((product) => (
                  <option key={product.slug} value={product.slug}>{getProductDisplayName(product)} · {getProductFormat(product)}</option>
                ))}</optgroup>
              ))}
            </select>
            <button type="submit" className="btn-primary">Continue to report request <span aria-hidden="true">→</span></button>
          </form>
          <p>Unsure which listing matches? <Link href="/contact?topic=report">Ask the team</Link>.</p>
        </section>
        <aside className={styles.aside}>
          <h2>Matching a batch</h2>
          <p>Use the product name, strength and batch identifier printed on your label. For a mixed pack, specify the component you want to check.</p>
          <h3>Requesting via Telegram</h3>
          <p>Send the same details to the store’s official account, <a href={SITE_TELEGRAM}>@apexlabaus</a>.</p>
        </aside>
      </div>
    </SupportPage>
  );
}
