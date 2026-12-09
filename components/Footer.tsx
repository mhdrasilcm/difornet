import Link from "next/link";
import { Logo } from "./Header";
import { navLinks } from "@/lib/data";
import { CELEBRATIONS_URL, GAMES_URL } from "@/lib/site";

const legal = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookies", href: "/cookies" },
  { label: "No refunds", href: "/refunds" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Security", href: "/security" },
];

export default function Footer() {
  const ig = process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://instagram.com/difornet";
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-about">
          <Logo />
          <p>
            Business websites, web apps and Android apps. Made in Palakkad, Kerala.
          </p>
        </div>
        <nav aria-label="Footer" className="footer-col">
          <h2>Explore</h2>
          {navLinks.map((l) => (
            <a key={l.id} href={l.href}>
              {l.label}
            </a>
          ))}
          <a href="#contact">Contact</a>
          <a href={CELEBRATIONS_URL} target="_blank" rel="noopener noreferrer">
            Celebrations site ↗
          </a>
          <a href={GAMES_URL} target="_blank" rel="noopener noreferrer">
            Games site ↗
          </a>
          <a href={ig} target="_blank" rel="noopener noreferrer">
            Instagram ↗
          </a>
        </nav>
        <nav aria-label="Legal" className="footer-col">
          <h2>Legal</h2>
          {legal.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
          <Link href="/cookies#preferences">Cookie preferences</Link>
        </nav>
      </div>
      <div className="footer-brand-wrap" aria-hidden>
        <p className="footer-brand">DiforNet</p>
      </div>
      <p className="wrap footer-copy">© {new Date().getFullYear()} DiforNet, Palakkad, Kerala, India</p>
    </footer>
  );
}
