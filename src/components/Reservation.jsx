import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { business } from "../data/cafeData";

export default function Reservation() {
  return (
    <section className="relative bg-paper">
      <div className="relative bg-ink px-5 sm:px-8 py-24 sm:py-28 text-center overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "radial-gradient(circle, var(--color-gold) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />
        <div className="relative mx-auto max-w-2xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="font-display text-4xl sm:text-5xl text-cream text-balance"
          >
            Save your table on the rooftop
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.08 }}
            className="mt-5 font-body text-base text-cream/65"
          >
            Open every day, {business.hours.time}. Booking takes less than a
            minute.
          </motion.p>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.16 }}
            href={business.links.reservation}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-9 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 font-body text-base font-semibold text-ink hover:-translate-y-0.5 transition-transform duration-300"
          >
            Reserve a Table
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
