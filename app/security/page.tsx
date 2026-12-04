import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Security and Responsible Disclosure",
  description: "How DiforNet keeps this site safe and how to report a security problem.",
  alternates: { canonical: "/security" },
};

export default function SecurityPage() {
  return (
    <LegalPage
      title="Security and Responsible Disclosure"
      updated="December 2026"
      sections={[
        {
          heading: "How this site is built",
          body: [
            "The site is a static website served over HTTPS through Cloudflare. It has no user accounts and does not collect payment details. The only data it receives is what you send through the contact form.",
          ],
        },
        {
          heading: "Reporting a vulnerability",
          body: [
            "If you find a security problem, please tell us through the contact form on the home page. Describe what you found and how to reproduce it. Our machine-readable contact details are in /.well-known/security.txt.",
          ],
        },
        {
          heading: "Ground rules",
          body: [],
          list: [
            "Act in good faith and avoid privacy violations, data destruction or service disruption.",
            "Do not run denial-of-service or spam attacks.",
            "Give us reasonable time to fix the issue before sharing it publicly.",
          ],
        },
        {
          heading: "What happens next",
          body: ["We review each report, fix real issues, and let you know when it is resolved."],
        },
      ]}
    />
  );
}
