import Link from "next/link";
import { SupportPage } from "@/components/SupportPage";
import styles from "@/components/SupportPage.module.css";
import { SITE_EMAIL, createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({ title: "Privacy | Apex Labs Australia", description: "How the storefront uses order, contact, review and referral information, and where to direct a privacy enquiry.", path: "/privacy" });

export default function PrivacyPage() {
  return (
    <SupportPage title="Privacy" intro="How the storefront uses information when you place an order, contact the team or submit a review.">
      <div className={styles.columns}>
        <div className={styles.body}>
          <section><h2>Orders and enquiries</h2><p>Checkout asks for contact and delivery details and records the items, amounts and notes you submit. The store uses these details to handle your order. Resend delivers the order notification and confirmation emails.</p><p>Contact form submissions are emailed to the team through Resend with your name, email, message and any order reference you include.</p></section>
          <section><h2>Reviews</h2><p>When review submissions are available, the store records your display name, email, rating and text using Supabase. Moderated reviews can display the name, rating and text publicly. Your email address is excluded from the public review feed.</p></section>
          <section><h2>Browser storage and referrals</h2><p>Your cart and most recent order confirmation are saved in this browser’s local storage. The order confirmation can include the contact and delivery details you entered. Clearing this site’s browser data removes those local copies.</p><p>The store uses GoAffPro for affiliate tracking. When an order completes, the integration can send the order reference, amounts, products, coupon and customer contact details to GoAffPro.</p></section>
        </div>
        <aside className={styles.aside}><h2>Privacy enquiries</h2><p>To ask about information associated with an order, enquiry or review, email <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a> or use the <Link href="/contact">contact form</Link>.</p></aside>
      </div>
    </SupportPage>
  );
}
