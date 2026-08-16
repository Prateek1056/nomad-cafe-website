import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { business } from "../data/cafeData";

export default function Reviews() {
  return (
    <section className="bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex justify-center gap-1"
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={20}
              className="fill-gold text-gold"
              strokeWidth={1.5}
            />
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.08 }}
          className="mt-5 font-display text-5xl sm:text-6xl text-cream"
        >
          {business.rating.value}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.14 }}
          className="mt-2 font-body text-sm uppercase tracking-[0.2em] text-cream/50"
        >
          {business.rating.count} {business.rating.source} Reviews
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="mt-6 font-body text-base text-cream/65 max-w-md mx-auto"
        >
          Rated by regulars on Google — read the full reviews before you
          visit.
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.26 }}
          href={business.links.googleReviews}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center rounded-full border border-cream/25 px-7 py-3 font-body text-sm font-medium text-cream hover:border-gold hover:text-gold transition-colors duration-300"
        >
          View Google Reviews
        </motion.a>
      </div>
    </section>
  );
}
