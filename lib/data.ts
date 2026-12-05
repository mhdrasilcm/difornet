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

export const services: Service[] = [
  {
    id: "wedding",
    index: "01",
    title: "Wedding invitation sites",
    description:
      "One link with the ceremony and venue details, a countdown and a map, in Malayalam and English.",
    deliverables: ["Malayalam and English text", "Countdown and venue map", "Opens straight from WhatsApp"],
    topic: "wedding",
    art: "wedding",
    tone: "yellow",
  },
  {
    id: "birthday",
    index: "02",
    title: "Birthday sites",
    description:
      "A playful page for the birthday star: a photo story, party details, a countdown and a place for guests to RSVP.",
    deliverables: ["Photo story of the year", "Party details and RSVP", "Animated surprises"],
    topic: "birthday",
    art: "birthday",
    tone: "dark",
  },
  {
    id: "gift",
    index: "03",
    title: "Gift sites",
    description:
      "Give someone a website as a gift: a reveal-to-open message or a memory timeline. Made for anniversaries, Onam, Vishu, Eid and Christmas.",
    deliverables: ["Reveal-to-open message", "Memory timeline", "Private link for one person"],
    topic: "gift",
    art: "gift",
    tone: "green",
  },
  {
    id: "website",
    index: "04",
    title: "Business websites",
    description:
      "Custom sites for local businesses, schools and brands, written in Next.js with no page builder.",
    deliverables: ["Responsive on every device", "Enquiry form wiring", "SEO and metadata"],
    topic: "website",
    art: "business",
    tone: "white",
  },
  {
    id: "app",
    index: "05",
    title: "Web apps, Android and APIs",
    description:
      "Web tools, Android apps and APIs with a database, hosting and a short post-launch support window.",
    deliverables: ["Next.js, React and Android", "Login and database", "Cloudflare or Vercel hosting"],
    topic: "app",
    art: "app",
    tone: "red",
  },
];

export const celebrations: Celebration[] = [
  {
    id: "muhurtham",
    kind: "Wedding",
    title: "Muhurtham",
    note: "Hindu ceremony",
    text: "Muhurtham time, temple or hall, family names and a map, in Malayalam and English.",
    topic: "wedding",
    art: "wedding",
    tone: "yellow",
    names: "Anjali & Arun",
    line: "Muhurtham, 10:30 am",
  },
  {
    id: "nikah",
    kind: "Wedding",
    title: "Nikah",
    note: "Muslim ceremony",
    text: "Nikah and reception details, the venue map and a guest RSVP, ready to share on WhatsApp.",
    topic: "wedding",
    art: "wedding",
    tone: "green",
    names: "Fathima & Rahim",
    line: "Nikah, 4:00 pm",
  },
  {
    id: "church",
    kind: "Wedding",
    title: "Church wedding",
    note: "Christian ceremony",
    text: "Service time, church and reception venues, with a countdown and a photo gallery.",
    topic: "wedding",
    art: "wedding",
    tone: "white",
    names: "Anna & Joseph",
    line: "Wedding mass, 11:00 am",
  },
  {
    id: "engagement",
    kind: "Wedding",
    title: "Engagement",
    note: "Nischayam and betrothal",
    text: "The date, the venue and a gallery for the day your families meet, in one link.",
    topic: "wedding",
    art: "wedding",
    tone: "red",
    names: "Save the date",
    line: "Engagement, 6:00 pm",
  },
  {
    id: "birthday",
    kind: "Birthday",
    title: "Birthday",
    note: "First to sixtieth",
    text: "An animated intro, a photo story of the year, party details and an RSVP.",
    topic: "birthday",
    art: "birthday",
    tone: "dark",
    names: "Meera turns five",
    line: "Party on Saturday",
  },
  {
    id: "anniversary",
    kind: "Gift",
    title: "Anniversary",
    note: "A site as the present",
    text: "A reveal-to-open message and a memory timeline for one person, on a private link.",
    topic: "gift",
    art: "gift",
    tone: "yellow",
    names: "Open your gift",
    line: "From Arun, with love",
  },
  {
    id: "festival",
    kind: "Gift",
    title: "Festival gift",
    note: "Onam, Vishu, Eid, Christmas",
    text: "A small seasonal surprise for family and friends, with your own message.",
    topic: "gift",
    art: "gift",
    tone: "green",
    names: "Happy Onam",
    line: "A message for you",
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
    text: "You get a link to open on your own phone. Changes are cheapest at this stage.",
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
    category: "Local business",
    title: "Sulthan Flooring Experts",
    description:
      "A clean service showcase and quote-inquiry site for a flooring contract business in Mundur, Palakkad.",
    outcome:
      "Replaced photos scattered across WhatsApp with a gallery, a service list and a quote request form.",
    tags: ["HTML and CSS", "Responsive UI", "Web3Forms"],
    imageUrl: "/projects/sulthan-flooring.png",
    liveUrl: process.env.NEXT_PUBLIC_PROJECT_URL_1,
  },
  {
    id: "the-golden-pitch",
    year: "2026",
    category: "Editorial tribute",
    title: "The Golden Pitch",
    description:
      "An interactive Lionel Messi editorial micro-site featuring career milestones and stats.",
    outcome:
      "A static site with no framework, deployed automatically through GitHub Actions.",
    tags: ["HTML and CSS", "Interactive layout", "GitHub Actions"],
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
