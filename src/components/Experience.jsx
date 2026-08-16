import { motion } from "framer-motion";
import { experienceFeatures } from "../data/cafeData";

export default function Experience() {
  return (
    <section className="relative bg-paper text-ink py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6 items-end">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="md:col-span-8 font-display text-4xl sm:text-5xl leading-[1.08] text-balance"
          >
            What an evening at Nomad looks like.
          </motion.h2>
          <p className="md:col-span-4 font-body text-sm text-ink/60 md:text-right">
            Five things that shape the Nomad rooftop experience.
          </p>
        </div>

        <div className="mt-16 border-t border-ink/15">
          {experienceFeatures.map((feature, i) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.06 }}
              className="group grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline border-b border-ink/15 py-7 sm:py-9"
            >
              <span className="sm:col-span-2 font-display text-lg text-clay">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="sm:col-span-4 font-display text-2xl sm:text-3xl transition-colors duration-300 group-hover:text-clay">
                {feature.title}
              </h3>
              <p className="sm:col-span-6 font-body text-sm sm:text-base text-ink/65 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
