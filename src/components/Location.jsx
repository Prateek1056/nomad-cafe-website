import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import InstagramGlyph from "./icons/InstagramGlyph";
import { business } from "../data/cafeData";

const rows = [
  {
    icon: MapPin,
    label: "Address",
    value: (
      <>
        {business.address.line1}
        <br />
        {business.address.line2}
      </>
    ),
  },
  {
    icon: Clock,
    label: "Hours",
    value: (
      <>
        {business.hours.days}
        <br />
        {business.hours.time}
      </>
    ),
  },
  {
    icon: Phone,
    label: "Phone",
    value: (
      <a href={`tel:${business.phoneTel}`} className="hover:text-gold">
        {business.phoneDisplay}
      </a>
    ),
  },
  {
    icon: InstagramGlyph,
    label: "Instagram",
    value: (
      <a
        href={business.social.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-gold"
      >
        {business.social.instagramHandle}
      </a>
    ),
  },
];

export default function Location() {
  return (
    <section id="location" className="bg-paper text-ink py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="md:col-span-5"
        >
          <p className="font-body text-xs uppercase tracking-[0.3em] text-clay">
            Find us
          </p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl leading-[1.08] text-balance">
            Opposite MBM College, Ratanada
          </h2>

          <dl className="mt-10 space-y-6">
            {rows.map((row) => (
              <div key={row.label} className="flex gap-4">
                <row.icon
                  size={20}
                  className="mt-1 shrink-0 text-clay"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-body text-xs uppercase tracking-widest text-ink/45">
                    {row.label}
                  </dt>
                  <dd className="mt-1 font-body text-base text-ink/80 leading-relaxed">
                    {row.value}
                  </dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={business.links.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-body text-sm font-semibold text-cream hover:bg-clay transition-colors duration-300"
            >
              <Navigation size={16} />
              Get Directions
            </a>
            <a
              href={`tel:${business.phoneTel}`}
              className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-6 py-3 font-body text-sm font-medium text-ink hover:border-clay hover:text-clay transition-colors duration-300"
            >
              <Phone size={16} />
              Call Us
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="md:col-span-7"
        >
          <a
            href={business.links.directions}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex h-72 sm:h-full min-h-[320px] items-center justify-center overflow-hidden rounded-sm border border-ink/15 bg-ink"
            aria-label="Open Nomad Cafe location in Google Maps"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.22] transition-transform duration-700 group-hover:scale-105"
              style={{
                backgroundImage:
                  "linear-gradient(var(--color-ink-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-ink-line) 1px, transparent 1px)",
                backgroundSize: "34px 34px",
              }}
            />
            <div className="relative flex flex-col items-center gap-4 px-6 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-ink">
                <MapPin size={24} />
              </span>
              <p className="max-w-[220px] font-body text-sm text-cream/70">
                Opposite MBM College, Ratanada — tap to get directions
              </p>
              <span className="inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3 font-body text-sm font-semibold text-ink shadow-lg transition-transform duration-300 group-hover:-translate-y-0.5">
                Open in Google Maps
              </span>
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
