import { motion } from "framer-motion";
import { Music2 } from "lucide-react";
import InstagramGlyph from "./icons/InstagramGlyph";
import { business } from "../data/cafeData";

export default function Events() {
  return (
    <section id="events" className="bg-paper text-ink py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-clay/40 text-clay"
        >
          <Music2 size={22} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.08 }}
          className="mt-6 font-display text-4xl sm:text-5xl text-balance"
        >
          Music & open mics, announced as they happen
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.14 }}
          className="mt-5 font-body text-base sm:text-lg text-ink/65 max-w-xl mx-auto"
        >
          Follow Nomad on Instagram for upcoming events and open mics.
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          href={business.social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-body text-sm font-semibold text-cream hover:bg-clay transition-colors duration-300"
        >
          <InstagramGlyph size={17} />
          Follow on Instagram
        </motion.a>
      </div>
    </section>
  );
}
