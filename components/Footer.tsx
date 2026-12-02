import Link from "next/link";
import { Logo } from "./Header";
import { navLinks } from "@/lib/data";

export default function Footer() {
  const ig = process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://instagram.com/difornet";
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Logo />
          <p className="footer-text">
            Websites for weddings, birthdays and gifts, plus games, apps and cloud software.
            Made in Palakkad, Kerala.
          </p>
        </div>
        <nav aria-label="Footer" className="footer-links">
          {navLinks.map((l) => (
            <a key={l.id} href={l.href}>
              {l.label}
            </a>
          ))}
          <a href="#contact">Contact</a>
        </nav>
        <div className="footer-links">
          <a href={ig} target="_blank" rel="noopener noreferrer">
            Instagram ↗
          </a>
          <a href="https://github.com/mhdrasilcm/difornet" target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <a href="/sitemap.xml">Sitemap</a>
        </div>
      </div>
      <p className="footer-brand" aria-hidden>
        DiforNet
      </p>
      <p className="wrap footer-copy">© {new Date().getFullYear()} DiforNet · Palakkad, Kerala, India</p>
    </footer>
  );
}
