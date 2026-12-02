import React from "react";
import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Arjun Patnaik",
    role: "Founder, Kalinga MedTech",
    quote:
      "Nitya Sundaram Productions turned our clinic workflow into a fast, intuitive app. Our patients book appointments in seconds now.",
    image: "/TechIMG/client-arjun.jpg",
  },
  {
    name: "Priya Mohanty",
    role: "Director, Utkal Retail Co.",
    quote:
      "Their team rebuilt our storefront with clarity and speed. Mobile checkouts doubled within the first month of launch.",
    image: "/TechIMG/client-priya.jpg",
  },
  {
    name: "Rohan Dash",
    role: "Co-Founder, Odisha Logistics Hub",
    quote:
      "Clean execution, transparent timelines, and zero guesswork. Our live tracking dashboard saved hours of manual coordination every day.",
    image: "/TechIMG/client-rohan.jpg",
  },
];

export default function ClientVoices() {
  return (
    <section className="relative w-full bg-brand-surface text-slate-900 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-brand-earth/15 overflow-hidden">
      {/* Subtle Sun, Water & Earth ambient orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 right-1/3 h-72 w-72 rounded-full bg-brand-gold/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-brand-teal/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-earth mb-3.5">
            Client Voices
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-teal">
            Trusted by{" "}
            <span className="bg-gradient-to-r from-brand-teal to-brand-earth bg-clip-text text-transparent underline decoration-brand-gold/70 decoration-4 underline-offset-8">
              Real Leaders
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.12 }}
              className="group relative flex flex-col justify-between rounded-3xl bg-white/75 backdrop-blur-xl backdrop-saturate-150 border border-white/90 ring-1 ring-brand-earth/15 p-6 sm:p-7 shadow-[0_8px_30px_rgba(15,76,92,0.06)] hover:bg-white/95 hover:ring-brand-gold/60 hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-1 text-brand-gold">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star key={starIdx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gold/15 text-brand-earth">
                    <Quote className="w-4 h-4" />
                  </span>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-brand-earth/10 flex items-center gap-3.5">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-brand-gold/50 shadow-sm shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-brand-teal truncate">
                    {item.name}
                  </h3>
                  <p className="text-xs font-medium text-brand-earth truncate">
                    {item.role}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
