import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { galleryImages } from "../data/cafeData";

const spanClass = {
  tall: "sm:row-span-2",
  wide: "sm:col-span-2",
  normal: "",
};

export default function Gallery() {
  const [active, setActive] = useState(null);

  return (
    <section id="gallery" className="bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-gold-soft">
            A look inside
          </p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl text-cream text-balance">
            The rooftop, in frame
          </h2>
          <p className="mt-4 font-body text-sm text-cream/50">
            A feel for the food, the coffee and the evening on the rooftop.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 auto-rows-[160px] sm:auto-rows-[200px] gap-3 sm:gap-4">
          {galleryImages.map((img, i) => (
            <motion.button
              key={img.src + i}
              type="button"
              onClick={() => setActive(img)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: (i % 4) * 0.06 }}
              className={`relative overflow-hidden rounded-sm focus-visible:outline-2 focus-visible:outline-gold ${spanClass[img.span] || ""}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-5"
            role="dialog"
            aria-modal="true"
            aria-label="Image preview"
            onClick={() => setActive(null)}
          >
            <button
              type="button"
              aria-label="Close image preview"
              onClick={() => setActive(null)}
              className="absolute top-5 right-5 text-cream/80 hover:text-gold"
            >
              <X size={28} />
            </button>
            <motion.img
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              src={active.src}
              alt={active.alt}
              className="max-h-[85vh] max-w-[92vw] rounded-sm object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
