import type { Occasion, Service, Step, Work, FAQ, NavLink } from "@/types";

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
  { id: "game", label: "Game dev" },
  { id: "website", label: "Website" },
  { id: "app", label: "App / API" },
  { id: "other", label: "Something else" },
];

export const marquee = [
  "Wedding invitation sites",
  "Birthday sites",
  "Gift sites",
  "Game development",
  "Business websites",
  "Android apps",
  "Made in Kerala",
];

export const services: Service[] = [
  {
    id: "wedding",
    index: "01",
    icon: "💍",
    title: "Wedding Invitation Sites",
    description:
      "One link that holds your whole wedding: ceremony and venue details, a live countdown and a map, in Malayalam and English.",
    deliverables: ["Malayalam + English", "Countdown & venue map", "WhatsApp-ready link"],
    topic: "wedding",
  },
  {
    id: "birthday",
    index: "02",
    icon: "🎂",
    title: "Birthday Sites",
    description:
      "A playful page for the birthday star: photo story, party details, countdown and a space for guests to RSVP.",
    deliverables: ["Photo story", "Party details & RSVP", "Animated surprises"],
    topic: "birthday",
  },
  {
    id: "gift",
    index: "03",
    icon: "🎁",
    title: "Gift Sites",
    description:
      "Give someone a website as a gift: a reveal-to-open message, a memory timeline or a tiny game. Made for anniversaries, Onam, Vishu, Eid and Christmas.",
    deliverables: ["Reveal-to-open message", "Memory timeline", "Hidden mini-game"],
    topic: "gift",
  },
  {
    id: "game",
    index: "04",
    icon: "🎮",
    title: "Game Development",
    description:
      "Browser and mobile games built from scratch: arcade, puzzle and 3D-style experiences, plus branded mini-games for events and shops.",
    deliverables: ["Plays in any browser", "Touch + keyboard controls", "Custom art & sound"],
    topic: "game",
  },
  {
    id: "website",
    index: "05",
    icon: "🌐",
    title: "Business Websites",
    description:
      "Fast, custom-designed sites for local businesses, schools and brands, built cleanly from scratch without bloated page builders.",
    deliverables: ["Responsive UI", "Enquiry form wiring", "SEO & metadata"],
    topic: "website",
  },
  {
    id: "app",
    index: "06",
    icon: "📱",
    title: "Web Apps, Android & APIs",
    description:
      "Interactive web tools, Android apps and APIs with databases, hosting and dependable support after launch.",
    deliverables: ["Next.js, React & Android", "Auth & database", "Cloudflare / Vercel"],
    topic: "app",
  },
];

export const occasions: Occasion[] = [
  {
    id: "wedding",
    icon: "💍",
    title: "Wedding",
    tagline: "Muhurtham, Nikah or church wedding, your invite lives on one beautiful link.",
    features: [
      "Malayalam and English text",
      "Countdown and Google Maps venue",
      "Photo gallery and family details",
      "Shares straight to WhatsApp",
    ],
    topic: "wedding",
  },
  {
    id: "birthday",
    icon: "🎂",
    title: "Birthday",
    tagline: "From a first birthday to a 60th, with photos, music and a little magic.",
    features: [
      "Age-themed animated intro",
      "Photo story of the year",
      "Party time, place and RSVP",
      "Optional surprise message",
    ],
    topic: "birthday",
  },
  {
    id: "gift",
    icon: "🎁",
    title: "Gift",
    tagline: "A website that is the present. Open it, play with it, remember it.",
    features: [
      "Reveal-to-open surprise",
      "Memories and love-note timeline",
      "Mini-games and quizzes",
      "Private link for one person",
    ],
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
      "Invitation, birthday and gift sites are usually ready within a few days once we have your details and photos. Games, web apps and Android apps are scoped individually after our first conversation.",
  },
  {
    question: "How much does it cost?",
    answer:
      "It depends on pages, features and timeline. Share the details and you will get a clear quote upfront, before any work starts.",
  },
  {
    question: "What kind of games do you build?",
    answer:
      "Browser and mobile games such as arcade, puzzle and 3D-style experiences, plus branded mini-games for events and shops. Tell us the idea and we will suggest what fits.",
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
