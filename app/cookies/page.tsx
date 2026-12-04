import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import CookiePreferences from "@/components/CookiePreferences";

export const metadata: Metadata = {
  title: "Cookie Policy and Preferences",
  description: "What this site stores in your browser and how to change your cookie choices.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      updated="December 2026"
      intro="This page explains what DiforNet's website stores in your browser, why, and how you can change your choice."
      sections={[
        {
          heading: "What we store",
          body: ["The site keeps one small entry in your browser's local storage:"],
          list: [
            "difornet-cookie-consent: remembers whether you accepted or rejected optional cookies. It is essential, so it is stored even if you reject optional cookies.",
          ],
        },
        {
          heading: "Optional cookies and analytics",
          body: [
            "The site does not currently run analytics or advertising cookies. If we add privacy-friendly analytics later, it will only load after you accept optional cookies.",
          ],
        },
        {
          heading: "Third parties",
          body: [
            "When you send the contact form, your message is processed by Web3Forms. The site is delivered through Cloudflare, which may use technical cookies or logs for security and delivery. Their own policies apply to that processing.",
          ],
        },
        {
          heading: "Changing your choice",
          body: [
            "Use the controls below to allow, reject or clear your choice at any time. You can also clear this site's data in your browser settings.",
          ],
        },
      ]}
    >
      <CookiePreferences />
    </LegalPage>
  );
}
