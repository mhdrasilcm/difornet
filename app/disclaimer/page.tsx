import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Limits on the information and previews shown on the DiforNet website.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      updated="December 2026"
      sections={[
        {
          heading: "General information",
          body: [
            "The content on this site describes our services in general terms. It is not a binding offer. Prices, timelines and features are confirmed in writing for each project.",
          ],
        },
        {
          heading: "Examples and previews",
          body: [
            "Names, dates and venues shown in sample invitations and previews are placeholders. Screenshots of past work may differ from the live sites as clients update them.",
          ],
        },
        {
          heading: "No guarantees",
          body: [
            "We take care to build reliable sites, but we cannot guarantee uninterrupted availability, particular search rankings or particular business results.",
          ],
        },
        {
          heading: "External links",
          body: ["Links to other sites are for convenience. We do not control their content and are not responsible for it."],
        },
      ]}
    />
  );
}
