import React, { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, ChevronDown, HelpCircle } from "lucide-react";

const Faqs = ({ faqs = [] }) => {
  const [activeQuestion, setActiveQuestion] = useState(null);
  const visibleFaqs = faqs.slice(0, 5);

  return (
    <section
      id="faq"
      className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-brand-surface text-slate-900 border-t border-brand-earth/15 overflow-hidden"
    >
      {/* Subtle Sun & Water ambient glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-brand-gold/15 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-brand-teal/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Sticky Header Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
          className="lg:col-span-5 lg:sticky lg:top-28 text-center lg:text-left"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-earth mb-3.5">
            <HelpCircle className="w-3.5 h-3.5" />
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-teal tracking-tight leading-tight">
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-brand-teal to-brand-earth bg-clip-text text-transparent underline decoration-brand-gold/70 decoration-4 underline-offset-8">
              Questions
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-md mx-auto lg:mx-0 leading-relaxed">
            Clear answers on timelines, process, and how we work together.
          </p>

          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-gold hover:bg-brand-gold-hover px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-950 shadow-sm transition-colors"
          >
            <span>Still have questions? Book a Call</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Right Accordion Column */}
        <div className="lg:col-span-7 space-y-3.5">
          {visibleFaqs.map((faq, idx) => {
            const isOpen = activeQuestion === idx;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                viewport={{ once: true }}
                className={`rounded-2xl bg-white/80 backdrop-blur-xl border border-white/90 transition-all duration-200 ${
                  isOpen
                    ? "ring-2 ring-brand-gold/70 shadow-[0_12px_32px_rgba(229,169,60,0.14)] bg-white/95"
                    : "ring-1 ring-brand-earth/15 shadow-[0_6px_20px_rgba(15,76,92,0.05)] hover:ring-brand-gold/50"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActiveQuestion(isOpen ? null : idx)}
                  className="w-full px-4 sm:px-6 py-4 text-left flex justify-between items-center gap-3 sm:gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold transition-colors ${
                        isOpen
                          ? "bg-brand-gold text-slate-950"
                          : "bg-brand-gold/20 text-brand-earth"
                      }`}
                    >
                      {num}
                    </span>
                    <span className="font-bold text-sm sm:text-base text-brand-teal leading-snug">
                      {faq.q}
                    </span>
                  </div>

                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen
                        ? "bg-brand-teal text-white border-brand-teal"
                        : "bg-brand-surface text-brand-teal border-brand-earth/15"
                    }`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>

                <motion.div
                  initial={false}
                  animate={{
                    height: isOpen ? "auto" : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-4 sm:px-6 pb-5 pt-1">
                    <p className="pt-3 border-t border-brand-earth/10 text-slate-600 leading-relaxed text-xs sm:text-sm md:text-base">
                      {faq.a}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Faqs;
