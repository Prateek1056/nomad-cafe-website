import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-paper py-24 sm:py-32 text-ink"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 sm:px-8 md:grid-cols-12 md:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="md:col-span-5 md:sticky md:top-28 self-start"
        >
          <p className="font-body text-xs uppercase tracking-[0.3em] text-clay">
            More than a cafe
          </p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl leading-[1.08] text-balance">
            A rooftop built for slow evenings and loud conversations.
          </h2>
          <p className="mt-6 font-body text-base sm:text-lg text-ink/70 max-w-md">
            Nomad Cafe is a rooftop hangout in Ratanada — coffee, comfort
            food, music and open mics, all under the Jodhpur sky. It's where
            college afternoons turn into late-night conversations.
          </p>
        </motion.div>

        <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <motion.figure
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="sm:col-span-2 overflow-hidden rounded-sm"
          >
            <img
              src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=1400&auto=format&fit=crop"
              alt="Friends gathered around a table on a rooftop terrace in the evening"
              className="h-64 sm:h-80 w-full object-cover"
              loading="lazy"
            />
          </motion.figure>

          {[
            {
              title: "Coffee & conversation",
              text: "Premium coffee, shakes and tea made for tables that don't want to be rushed.",
            },
            {
              title: "Music & open mic",
              text: "The rooftop turns into a stage on select nights — announced on Instagram.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.1 }}
              className="border-t border-ink/15 pt-5"
            >
              <h3 className="font-display text-xl text-ink">{item.title}</h3>
              <p className="mt-2 font-body text-sm text-ink/65 leading-relaxed">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
