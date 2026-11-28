import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { SupportPage } from "@/components/SupportPage";
import styles from "@/components/SupportPage.module.css";
import { getProduct, getProductDisplayName, getProductFormat } from "@/lib/catalog";
import { SITE_EMAIL, SITE_TELEGRAM, createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Contact | Apex Labs Australia",
  description: "Contact Apex Labs Australia for order support, catalogue questions and product test report requests.",
  path: "/contact",
});

export default function ContactPage({ searchParams }: { searchParams: { product?: string; topic?: string } }) {
  const product = typeof searchParams.product === "string" ? getProduct(searchParams.product) : undefined;
  const item = product ? `${getProductDisplayName(product)} · ${getProductFormat(product)}` : "";
  const report = searchParams.topic === "report";
  const subject = report ? `Test report request${item ? ` — ${item}` : ""}` : (item ? `Product enquiry — ${item}` : "");
  const contents = product?.contents?.join(", ");
  const message = report && item
    ? `Please send the available test report for ${item}.${contents ? `\nPack contents: ${contents}.` : ""}\n\nBatch number (if known): `
    : "";

  return (
    <SupportPage title={report ? "Request a test report" : "Contact us"} intro={report ? "Include the product, strength and pack. A batch number helps the team match the documentation." : "Get in touch about a product, order, delivery or test report."}>
      <div className={styles.columns}>
        <section className={styles.body}>
          <h2>Your enquiry</h2>
          <ContactForm key={`${searchParams.topic ?? ""}:${item}`} subject={subject} message={message}/>
        </section>
        <aside className={styles.aside}>
          <h2>Contact details</h2>
          <dl>
            <dt>Email</dt><dd><a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a></dd>
            <dt>Telegram</dt><dd><a href={SITE_TELEGRAM}>@apexlabaus</a></dd>
            <dt>Support hours</dt><dd>Monday–Friday, 9 am–5 pm AEST</dd>
          </dl>
          <p>For delivery questions, include your order number. <Link href="/shipping">View shipping information</Link>.</p>
        </aside>
      </div>
    </SupportPage>
  );
}
