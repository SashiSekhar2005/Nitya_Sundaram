import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Compass, PenTool, Code2, Rocket, TrendingUp, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discover",
    caption: "Clarify goals fast",
    icon: Compass,
  },
  {
    number: "02",
    title: "Design",
    caption: "Prototype user flows",
    icon: PenTool,
  },
  {
    number: "03",
    title: "Build",
    caption: "Engineer scalable code",
    icon: Code2,
  },
  {
    number: "04",
    title: "Launch",
    caption: "Deploy with confidence",
    icon: Rocket,
  },
  {
    number: "05",
    title: "Grow",
    caption: "Optimize and scale",
    icon: TrendingUp,
  },
];

export default function HowWeWork() {
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <section className="relative w-full bg-brand-surface text-slate-900 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-brand-earth/15 overflow-hidden">
      {/* Subtle Sun, Water & Earth ambient orbs for glassmorphism */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-brand-gold/15 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-brand-teal/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-earth mb-3.5">
            How We Work
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-teal">
            From Idea to{" "}
            <span className="bg-gradient-to-r from-brand-teal to-brand-earth bg-clip-text text-transparent underline decoration-brand-gold/70 decoration-4 underline-offset-8">
              Impact
            </span>
          </h2>
        </motion.div>

        {/* 5-Step Strip: All 5 cards start stacked at 1st position & slowly move right (2s each) */}
        <div className="relative">
          {/* Desktop Animated Connecting Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 2.5, ease: "easeOut" }}
            style={{ transformOrigin: "left" }}
            className="hidden lg:block absolute top-11 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-brand-gold via-brand-earth/60 to-brand-teal z-0"
          />

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const startX = isDesktop
                ? idx === 0
                  ? 0
                  : `calc(-${idx} * (100% + 1.25rem))`
                : -32;

              return (
                <motion.div
                  key={step.title}
                  initial={{
                    x: startX,
                    y: isDesktop ? idx * -2 : 0,
                    opacity: isDesktop ? (idx === 0 ? 1 : 0.92) : 0,
                  }}
                  whileInView={{
                    x: 0,
                    y: 0,
                    opacity: 1,
                  }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: isDesktop ? 2 : 0.8,
                    delay: isDesktop ? idx * 0.45 : idx * 0.15,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ zIndex: steps.length - idx }}
                  className="group relative flex flex-col items-center text-center rounded-2xl bg-white/80 backdrop-blur-xl backdrop-saturate-150 border border-white/90 ring-1 ring-brand-earth/15 p-6 shadow-[0_8px_30px_rgba(15,76,92,0.08)] hover:bg-white/95 hover:ring-brand-gold/60 hover:shadow-[0_16px_36px_rgba(229,169,60,0.16)] transition-shadow duration-300"
                >
                  <span className="absolute top-3.5 right-4 text-[11px] font-bold tracking-widest text-brand-earth/60 group-hover:text-brand-earth transition-colors">
                    {step.number}
                  </span>

                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gold/20 border border-brand-gold/35 text-brand-earth group-hover:bg-brand-gold group-hover:text-slate-950 group-hover:scale-110 transition-all duration-300 shadow-xs">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-brand-teal flex items-center gap-1.5">
                    <span>{step.title}</span>
                    {idx < steps.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-brand-gold group-hover:translate-x-1 transition-transform duration-200" />
                    )}
                  </h3>

                  <p className="mt-1.5 text-xs sm:text-sm font-medium text-slate-600">
                    {step.caption}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
