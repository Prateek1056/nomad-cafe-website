import InstagramGlyph from "./icons/InstagramGlyph";
import { business, navLinks } from "../data/cafeData";

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-ink-line">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14 grid grid-cols-1 sm:grid-cols-3 gap-10">
        <div>
          <p className="font-display text-2xl text-cream">
            Nomad<span className="text-gold">.</span>
          </p>
          <p className="mt-3 font-body text-sm text-cream/50 max-w-xs">
            {business.tagline}
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="font-body text-xs uppercase tracking-[0.2em] text-cream/40">
            Explore
          </p>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-body text-sm text-cream/70 hover:text-gold transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-body text-xs uppercase tracking-[0.2em] text-cream/40">
            Visit
          </p>
          <p className="mt-4 font-body text-sm text-cream/70 leading-relaxed">
            {business.address.line1}
            <br />
            {business.address.line2}
          </p>
          <a
            href={business.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nomad Cafe on Instagram"
            className="mt-4 inline-flex items-center gap-2 font-body text-sm text-cream/70 hover:text-gold transition-colors"
          >
            <InstagramGlyph size={16} />
            {business.social.instagramHandle}
          </a>
        </div>
      </div>

      <div className="border-t border-ink-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-body text-xs text-cream/35">
            © {new Date().getFullYear()} Nomad Cafe, Jodhpur. All rights
            reserved.
          </p>
          <p className="font-body text-xs text-cream/35">
            {business.hours.days}, {business.hours.time}
          </p>
        </div>
      </div>
    </footer>
  );
}
