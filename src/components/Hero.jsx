import { motion } from "framer-motion";
import { Clock, MapPin, ArrowRight } from "lucide-react";
import { business } from "../data/cafeData";
import SkylineDivider from "./SkylineDivider";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut", delay: i * 0.12 },
  }),
};

export default function Hero() {
  return (
    <section id="top" className="relative">
      <div className="relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-ink">
        {/* Swap for verified Nomad Cafe rooftop photography when available */}
        <img
          src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?q=80&w=1800&auto=format&fit=crop"
          alt="Rooftop cafe seating lit by string lights at dusk"
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-ink/20" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-24 sm:px-8 sm:pb-28">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="mb-5 font-body text-xs sm:text-sm uppercase tracking-[0.3em] text-gold-soft"
          >
            {business.shortTagline}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="max-w-3xl text-balance font-display text-[2.35rem] leading-[1.08] text-cream sm:text-6xl md:text-7xl"
          >
            Your New Rooftop Escape in Jodhpur
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-6 max-w-xl text-balance font-body text-base sm:text-lg text-cream/80"
          >
            Good food, premium coffee, music and laid-back rooftop vibes —
            right opposite MBM College.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 font-body text-sm text-cream/75"
          >
            <span className="inline-flex items-center gap-2">
              <Clock size={16} className="text-gold" />
              {business.hours.shortTime}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-gold" />
              {business.address.shortLandmark}
            </span>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href={business.links.reservation}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-body text-[15px] font-semibold text-ink transition-transform duration-300 hover:-translate-y-0.5"
            >
              Reserve a Table
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-7 py-3.5 font-body text-[15px] font-medium text-cream transition-colors duration-300 hover:border-gold hover:text-gold"
            >
              Explore Menu
            </a>
          </motion.div>
        </div>
      </div>

      <SkylineDivider className="absolute -bottom-px left-0 right-0" />
    </section>
  );
}
