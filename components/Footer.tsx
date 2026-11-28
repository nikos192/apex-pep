import Link from "next/link";
import { SITE_EMAIL, SITE_NAME, SITE_TELEGRAM } from "@/lib/site";
import styles from "./StoreShell.module.css";

const linkGroups = [
  { heading: "Catalogue", links: [["All products", "/peptides"], ["Bulk packs", "/bulk-deals"], ["Test reports", "/test-reports"]] },
  { heading: "Customer care", links: [["Contact", "/contact"], ["Shipping", "/shipping"], ["Customer reviews", "/customer-reviews"]] },
  { heading: "Information", links: [["About Apex Labs", "/about"], ["Research use", "/research"], ["Privacy", "/privacy"]] },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container-custom">
        <div className={styles.footerGrid}>
          <div>
            <Link className={styles.footerBrand} href="/" translate="no">{SITE_NAME}</Link>
            <p>Australian supplier of laboratory research materials.</p>
            <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>
            <a href={SITE_TELEGRAM}>Telegram @apexlabaus</a>
          </div>
          {linkGroups.map(({ heading, links }) => (
            <nav aria-label={`Footer ${heading.toLowerCase()}`} key={heading}>
              <h2>{heading}</h2>
              {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            </nav>
          ))}
        </div>
        <div className={styles.finePrint}>
          <p>For laboratory research only. Not for human or veterinary use.</p>
          <p>© {new Date().getFullYear()} {SITE_NAME}</p>
        </div>
      </div>
    </footer>
  );
}
