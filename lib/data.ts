import type { Service, Step, Work, FAQ, NavLink } from "@/types";
import { CELEBRATIONS_URL, GAMES_URL } from "./site";

export const navLinks: NavLink[] = [
  { label: "Services", href: "#services", id: "services" },
  { label: "Process", href: "#process", id: "process" },
  { label: "Work", href: "#works", id: "works" },
  { label: "FAQ", href: "#faq", id: "faq" },
];

export const topics = [
  { id: "website", label: "Website" },
  { id: "app", label: "Web app or API" },
  { id: "android", label: "Android app" },
  { id: "other", label: "Something else" },
];

export const services: Service[] = [
  {
    id: "website",
    index: "01",
    title: "Business websites",
    description:
      "Custom sites for local businesses, schools and brands, written in Next.js with no page builder.",
    deliverables: ["Responsive on every device", "Enquiry form wiring", "SEO and metadata"],
    topic: "website",
    img: "/projects/sulthan-flooring.png",
    tone: "white",
  },
  {
    id: "app",
    index: "02",
    title: "Web apps, Android and APIs",
    description:
      "Web tools, Android apps and APIs with a database, hosting and a short post-launch support window.",
    deliverables: ["Next.js, React and Android", "Login and database", "Cloudflare or Vercel hosting"],
    topic: "app",
    img: "/art/app.webp",
    tone: "dark",
  },
  {
    id: "celebrations",
    index: "03",
    title: "Celebration sites",
    description:
      "Wedding invitations, birthday pages and gift sites for families across Kerala. They live on their own site.",
    deliverables: ["Wedding invitation sites", "Birthday sites", "Gift sites"],
    topic: "other",
    img: "/art/celebrations.webp",
    tone: "white",
    href: CELEBRATIONS_URL,
  },
  {
    id: "games",
    index: "04",
    title: "Our games",
    description:
      "We make games for ourselves, not for clients. Play them in the browser on their own site.",
    deliverables: ["Made in-house", "Play in the browser", "Not for hire"],
    topic: "other",
    img: "/art/games.webp",
    tone: "dark",
    href: GAMES_URL,
  },
];

export const steps: Step[] = [
  {
    index: "01",
    title: "Tell us what you need",
    text: "Share what the site is for and a few examples you like. We reply on WhatsApp or email and agree the plan.",
  },
  {
    index: "02",
    title: "See a live preview",
    text: "You get a link to open on your own phone. Changes are cheapest at this stage.",
  },
  {
    index: "03",
    title: "Polish together",
    text: "Copy, spellings, Malayalam text and layout get checked before anything goes out.",
  },
  {
    index: "04",
    title: "Launch and share",
    text: "Your site goes live on its own address. Share it anywhere.",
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
    id: "hss-mundur",
    category: "School website",
    title: "HSS Mundur",
    description:
      "The website for Higher Secondary School Mundur in Palakkad, with the school's history, results and contact details.",
    outcome: "One place for parents and students to find the school online.",
    tags: ["Responsive UI"],
    imageUrl: "/projects/hss-mundur.png",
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
    question: "Where do I order a wedding, birthday or gift site?",
    answer: `On our celebrations site at ${CELEBRATIONS_URL.replace("https://", "")}. It is built for families across Kerala and has its own order form.`,
  },
  {
    question: "Do you build games for clients?",
    answer: `No. We make games only for ourselves, so we do not take game orders. You can play ours at ${GAMES_URL.replace("https://", "")}.`,
  },
  {
    question: "How does a project start?",
    answer:
      "Send the form below with what you need and a rough idea. You will get a reply within 2 business days with the plan and next steps before any work begins.",
  },
  {
    question: "Can the site be in Malayalam?",
    answer: "Yes. Pages can be in Malayalam, English or both, with fonts that display correctly on every phone.",
  },
  {
    question: "How long does it take?",
    answer:
      "Business websites usually take one to two weeks once we have your content. Web apps and Android apps are scoped individually after our first conversation.",
  },
  {
    question: "How much does it cost?",
    answer:
      "It depends on pages, features and timeline. Share the details and you will get a clear quote upfront, before any work starts.",
  },
  {
    question: "Which technologies do you use?",
    answer:
      "Clean HTML, CSS and JavaScript, React, Next.js and TypeScript for the web, native tooling for Android, and PostgreSQL with Cloudflare or Vercel for hosting and APIs.",
  },
  {
    question: "Do you offer support after launch?",
    answer: "Yes. Every project includes a short post-launch window for fixes, and longer maintenance can be arranged separately.",
  },
];
