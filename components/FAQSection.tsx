import Link from "next/link";

const questions = [
  {
    title: "Where do standard orders dispatch from?",
    answer: "Standard orders dispatch from Australia. Bulk orders have separate shipping arrangements.",
    href: "/shipping",
    link: "Shipping details",
  },
  {
    title: "How do I request a test report?",
    answer: "Open the product page and select the report request. Include your batch or order number if you have one.",
    href: "/test-reports",
    link: "Test reports",
  },
  {
    title: "Who can I contact about an order?",
    answer: "Contact Apex Labs Australia with your order number so the team can look it up.",
    href: "/contact",
    link: "Contact Apex",
  },
];

export default function FAQSection() {
  return (
    <section aria-labelledby="enquiries-heading" className="container-custom apex-home-help apex-home-section">
      <h2 id="enquiries-heading">Common enquiries</h2>
      <div>
        {questions.map(q => (
          <details key={q.href}>
            <summary>{q.title}</summary>
            <p>{q.answer} <Link href={q.href}>{q.link}</Link></p>
          </details>
        ))}
      </div>
    </section>
  );
}
