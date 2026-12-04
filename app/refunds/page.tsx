import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "No Refund and Cancellation Policy",
  description: "DiforNet does not offer refunds. How cancellations work.",
  alternates: { canonical: "/refunds" },
};

export default function RefundsPage() {
  return (
    <LegalPage
      title="No Refund Policy"
      updated="December 2026"
      intro="DiforNet sells custom digital work, so nothing is shipped and there are no physical returns. All payments are final and non-refundable."
      sections={[
        {
          heading: "No refunds",
          body: [
            "We do not offer refunds. Once a payment is made, whether an advance or a full payment, it is not returned, including if you cancel or change your mind after paying.",
          ],
        },
        {
          heading: "Agree the work before you pay",
          body: [
            "Before work starts, the scope, price and payment schedule are agreed in writing, usually by message or email. Please read it carefully, because payments are made against that agreement.",
          ],
        },
        {
          heading: "Cancelling a project",
          body: [
            "You can stop a project at any time by telling us. Work stops, and amounts already paid are not refunded.",
          ],
        },
        {
          heading: "If something is not right",
          body: [
            "Tell us and we will work to put it right within the agreed scope. Each project includes rounds of changes to that scope.",
          ],
        },
        {
          heading: "Third-party costs",
          body: [
            "Domain names, paid hosting, fonts or other third-party purchases made for your project are paid to those providers and are not refundable.",
          ],
        },
        {
          heading: "Contact",
          body: ["Use the contact form on the home page if you have a question about this policy."],
        },
      ]}
    />
  );
}
