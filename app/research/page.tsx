import Link from "next/link";
import { SupportPage } from "@/components/SupportPage";
import styles from "@/components/SupportPage.module.css";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({ title: "Research use | Apex Labs Australia", description: "Laboratory-use conditions, product labels, documentation and enquiries for research materials.", path: "/research" });

export default function ResearchPage() {
  return (
    <SupportPage title="Research use" intro="The catalogue is intended for laboratory research. Products are not for human or veterinary use.">
      <div className={styles.columns}>
        <div className={styles.body}>
          <section><h2>Before ordering</h2><p>Check the compound, strength, format and pack against your laboratory’s requirements. At checkout, customers acknowledge the research-use conditions and confirm they are authorised to receive the products.</p></section>
          <section><h2>Product records and handling</h2><p>Record the batch identifier from the label. Follow the handling and storage information supplied with the product and your institution’s procedures. For missing information, <Link href="/contact">contact the team</Link> with the product and batch details.</p></section>
          <section><h2>Australian regulatory information</h2><p>The Therapeutic Goods Administration explains how intended use, presentation and other factors affect the regulation of peptide products. Read the <a href="https://www.tga.gov.au/products/medicines/monitoring-and-compliance/how-we-regulate-therapeutic-peptide-products">TGA’s guidance on therapeutic peptide products</a>.</p></section>
        </div>
        <aside className={styles.aside}><h2>Batch documentation</h2><p>For a test report, include the product name, strength, pack and any batch reference printed on the label.</p><p><Link href="/test-reports">Request a test report</Link></p></aside>
      </div>
    </SupportPage>
  );
}
