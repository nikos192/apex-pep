import { CustomerReviews } from "@/components/CustomerReviews";
import { SupportPage } from "@/components/SupportPage";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({ title: "Customer reviews | Apex Labs Australia", description: "Read customer feedback about ordering, service, packaging and delivery from Apex Labs Australia.", path: "/customer-reviews" });

export default function CustomerReviewsPage() {
  return (
    <SupportPage title="Customer reviews" intro="Feedback about ordering, service, packaging and delivery.">
      <CustomerReviews />
    </SupportPage>
  );
}
