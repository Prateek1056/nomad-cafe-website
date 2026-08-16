import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { business, navLinks } from "../data/cafeData";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
        scrolled || open
          ? "bg-ink/95 backdrop-blur-sm border-b border-ink-line"
          : "bg-gradient-to-b from-ink/70 to-transparent border-b border-transparent"
      }`}
    >
      <nav
        className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between h-[72px]"
        aria-label="Primary"
      >
        <a
          href="#top"
          className="font-display text-xl sm:text-2xl tracking-tight text-cream"
        >
          Nomad<span className="text-gold">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-9 font-body text-[15px] text-cream/80">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="hover:text-gold transition-colors duration-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={business.links.reservation}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center rounded-full border border-gold/60 px-5 py-2.5 text-sm font-medium text-gold hover:bg-gold hover:text-ink transition-colors duration-300"
        >
          Reserve a Table
        </a>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center w-10 h-10 text-cream"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="md:hidden overflow-hidden bg-ink border-b border-ink-line"
          >
            <ul className="flex flex-col px-6 py-4 gap-1 font-body text-lg">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-cream/90 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2 pb-3">
                <a
                  href={business.links.reservation}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center rounded-full bg-gold text-ink px-6 py-3 text-base font-semibold"
                >
                  Reserve a Table
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
