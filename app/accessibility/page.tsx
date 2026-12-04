import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: "How DiforNet works to keep this website usable for everyone.",
  alternates: { canonical: "/accessibility" },
};

export default function AccessibilityPage() {
  return (
    <LegalPage
      title="Accessibility Statement"
      updated="December 2026"
      intro="We want this site to work for everyone, on any device. Our target is WCAG 2.2 level AA."
      sections={[
        {
          heading: "What we do",
          body: [],
          list: [
            "Semantic headings, landmarks and labelled form fields.",
            "Everything works with a keyboard, with visible focus outlines.",
            "Touch targets are at least 44px tall.",
            "Text and controls are checked for readable colour contrast.",
            "If your device is set to reduce motion, the scroll effects (tunnel, genie, carousel and reveals) are replaced by plain layouts.",
          ],
        },
        {
          heading: "Known limits",
          body: [
            "The scroll-driven effects are decorative and depend on JavaScript. The same content is available without them. Some sample previews use placeholder text that screen readers may read as written.",
          ],
        },
        {
          heading: "Tell us about a problem",
          body: [
            "If something on the site is hard to use, tell us through the contact form on the home page and we will work on a fix.",
          ],
        },
      ]}
    />
  );
}
