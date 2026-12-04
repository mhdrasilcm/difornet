import type { Celebration, Service, Step, Work, FAQ, NavLink } from "@/types";

export const navLinks: NavLink[] = [
  { label: "Services", href: "#services", id: "services" },
  { label: "Celebrate", href: "#celebrate", id: "celebrate" },
  { label: "Process", href: "#process", id: "process" },
  { label: "Works", href: "#works", id: "works" },
  { label: "FAQ", href: "#faq", id: "faq" },
];

export const topics = [
  { id: "wedding", label: "Wedding invite" },
  { id: "birthday", label: "Birthday site" },
  { id: "gift", label: "Gift site" },
  { id: "website", label: "Website" },
  { id: "app", label: "App / API" },
  { id: "other", label: "Something else" },
];

export const marquee = [
  "Wedding invitation sites",
  "Birthday sites",
  "Gift sites",
  "Business websites",
  "Android apps",
  "Made in Kerala",
];

export const services: Service[] = [
  {
    id: "wedding",
    index: "01",
    title: "Wedding invitation sites",
    description:
      "One link that holds your whole wedding: ceremony and venue details, a live countdown and a map, in Malayalam and English.",
    deliverables: ["Malayalam and English text", "Countdown and venue map", "Opens straight from WhatsApp"],
    topic: "wedding",
  },
  {
    id: "birthday",
    index: "02",
    title: "Birthday sites",
    description:
      "A playful page for the birthday star: a photo story, party details, a countdown and a place for guests to RSVP.",
    deliverables: ["Photo story of the year", "Party details and RSVP", "Animated surprises"],
    topic: "birthday",
  },
  {
    id: "gift",
    index: "03",
    title: "Gift sites",
    description:
      "Give someone a website as a gift: a reveal-to-open message or a memory timeline. Made for anniversaries, Onam, Vishu, Eid and Christmas.",
    deliverables: ["Reveal-to-open message", "Memory timeline", "Private link for one person"],
    topic: "gift",
  },
  {
    id: "website",
    index: "04",
    title: "Business websites",
    description:
      "Fast, custom-designed sites for local businesses, schools and brands, built from scratch without bloated page builders.",
    deliverables: ["Responsive on every device", "Enquiry form wiring", "SEO and metadata"],
    topic: "website",
  },
  {
    id: "app",
    index: "05",
    title: "Web apps, Android and APIs",
    description:
      "Interactive web tools, Android apps and APIs with a database, hosting and dependable support after launch.",
    deliverables: ["Next.js, React and Android", "Login and database", "Cloudflare or Vercel hosting"],
    topic: "app",
  },
];

export const celebrations: Celebration[] = [
  {
    id: "muhurtham",
    kind: "Wedding",
    title: "Muhurtham",
    note: "Hindu ceremony",
    text: "Muhurtham time, temple or hall, family names and a map, in Malayalam and English.",
    hue: 35,
    topic: "wedding",
  },
  {
    id: "nikah",
    kind: "Wedding",
    title: "Nikah",
    note: "Muslim ceremony",
    text: "Nikah and reception details, the venue map and a guest RSVP, ready to share on WhatsApp.",
    hue: 165,
    topic: "wedding",
  },
  {
    id: "church",
    kind: "Wedding",
    title: "Church wedding",
    note: "Christian ceremony",
    text: "Service time, church and reception venues, with a countdown and a photo gallery.",
    hue: 255,
    topic: "wedding",
  },
  {
    id: "birthday",
    kind: "Birthday",
    title: "Birthday",
    note: "First to sixtieth",
    text: "An animated intro, a photo story of the year, party details and an RSVP.",
    hue: 355,
    topic: "birthday",
  },
  {
    id: "anniversary",
    kind: "Gift",
    title: "Anniversary",
    note: "A site as the present",
    text: "A reveal-to-open message and a memory timeline for one person, on a private link.",
    hue: 85,
    topic: "gift",
  },
  {
    id: "festival",
    kind: "Gift",
    title: "Festival gift",
    note: "Onam, Vishu, Eid, Christmas",
    text: "A small seasonal surprise for family and friends, with your own message.",
    hue: 140,
    topic: "gift",
  },
];

export const steps: Step[] = [
  {
    index: "01",
    title: "Tell us the story",
    text: "Share the occasion, date and a few photos. We reply on WhatsApp or email and agree the plan.",
  },
  {
    index: "02",
    title: "See a live preview",
    text: "You get a real link to open on your own phone. Changes are easy at this stage.",
  },
  {
    index: "03",
    title: "Polish together",
    text: "Names, spellings, Malayalam text, music and timing get checked before anything goes out.",
  },
  {
    index: "04",
    title: "Launch and share",
    text: "Your site goes live on a fast link. Send it to everyone in one tap.",
  },
];

export const works: Work[] = [
  {
    id: "sulthan-flooring",
    year: "2026",
    category: "Local Business",
    title: "Sulthan Flooring Experts",
    description:
      "A clean service showcase and quote-inquiry site for a flooring contract business in Mundur, Palakkad.",
    outcome:
      "Replaced scattered WhatsApp photos with a structured gallery, service breakdown and a direct quote request.",
    tags: ["HTML / CSS", "Responsive UI", "Web3Forms"],
    imageUrl: "/projects/sulthan-flooring.png",
    liveUrl: process.env.NEXT_PUBLIC_PROJECT_URL_1,
  },
  {
    id: "the-golden-pitch",
    year: "2026",
    category: "Editorial Tribute",
    title: "The Golden Pitch",
    description:
      "An interactive Lionel Messi editorial micro-site featuring career milestones and stats.",
    outcome:
      "A lightweight static experience with zero framework overhead and automated deployment through GitHub Actions.",
    tags: ["HTML / CSS", "Interactive layout", "GitHub Actions"],
    liveUrl: process.env.NEXT_PUBLIC_PROJECT_URL_2,
  },
];

export const faqs: FAQ[] = [
  {
    question: "Do you take wedding, birthday and gift sites from anywhere in Kerala?",
    answer:
      "Yes. DiforNet is based in Palakkad and works with families and businesses across Kerala. Everything happens online, so you only need a phone and WhatsApp.",
  },
  {
    question: "Can the invitation be in Malayalam?",
    answer:
      "Yes. Pages can be in Malayalam, English or both, with fonts that display correctly on every phone.",
  },
  {
    question: "How does a project start?",
    answer:
      "Send the form below with the occasion, the date and what you have in mind. You will get a reply within 2 business days with the plan and next steps before any work begins.",
  },
  {
    question: "How long does it take?",
    answer:
      "Invitation, birthday and gift sites are usually ready within a few days once we have your details and photos. Business websites, web apps and Android apps are scoped individually after our first conversation.",
  },
  {
    question: "How much does it cost?",
    answer:
      "It depends on pages, features and timeline. Share the details and you will get a clear quote upfront, before any work starts.",
  },
  {
    question: "Do you build games for clients?",
    answer:
      "No. We make games only for ourselves, so we do not take game orders. Our focus is websites: invitations, birthday and gift sites, business sites and web apps.",
  },
  {
    question: "Which technologies do you use?",
    answer:
      "Clean HTML, CSS and JavaScript, React, Next.js and TypeScript for the web, native tooling for Android, and PostgreSQL with Cloudflare or Vercel for hosting and APIs.",
  },
  {
    question: "Do you offer support after launch?",
    answer:
      "Yes. Every project includes a short post-launch window for fixes, and longer maintenance can be arranged separately.",
  },
];
