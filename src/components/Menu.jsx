import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { business, menuCategories, menuItems } from "../data/cafeData";

export default function Menu() {
  const [active, setActive] = useState("all");

  const filtered =
    active === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === active);

  return (
    <section id="menu" className="bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-gold-soft">
            On the table
          </p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl text-cream text-balance">
            A menu built for sharing
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Menu categories"
          className="mt-10 flex flex-wrap justify-center gap-2 sm:gap-3"
        >
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active === cat.id}
              onClick={() => setActive(cat.id)}
              className={`rounded-full px-5 py-2 font-body text-sm transition-colors duration-300 border ${
                active === cat.id
                  ? "bg-gold text-ink border-gold font-semibold"
                  : "border-cream/25 text-cream/75 hover:border-gold hover:text-gold"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <ul className="mt-14 divide-y divide-ink-line">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.li
                key={item.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: "easeOut", delay: i * 0.04 }}
                className="flex items-start justify-between gap-4 sm:gap-6 py-5 sm:py-6"
              >
                <h3 className="min-w-0 font-display text-lg sm:text-2xl text-cream">
                  {item.name}
                </h3>
                <span className="mt-1 shrink-0 font-body text-xs uppercase tracking-widest text-gold-soft">
                  {menuCategories.find((c) => c.id === item.category)?.label}
                </span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        <div className="mt-14 text-center">
          <a
            href={business.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full border border-gold/60 px-7 py-3 font-body text-sm font-medium text-gold hover:bg-gold hover:text-ink transition-colors duration-300"
          >
            Visit on Instagram
          </a>
          <p className="mt-3 font-body text-xs text-cream/40">
            Full menu and pricing available at the cafe.
          </p>
        </div>
      </div>
    </section>
  );
}
