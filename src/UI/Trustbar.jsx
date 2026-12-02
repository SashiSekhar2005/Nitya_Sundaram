import React, { useEffect, useRef, useState } from "react";
import { FolderCheck, Users, Award, Globe, Building2, ShoppingBag, GraduationCap, HeartPulse, Landmark, Truck, Cloud } from "lucide-react";

const metrics = [
  { label: "Years of Craft", value: 4, suffix: "+", icon: Award, delay: 0 },
  { label: "Countries Served", value: 5, suffix: "+", icon: Globe, delay: 100 },
  { label: "Happy Clients", value: 25, suffix: "+", icon: Users, delay: 200 },
  { label: "Projects Delivered", value: 40, suffix: "+", icon: FolderCheck, delay: 300 },
];

const trustedSectors = [
  { name: "Startups & SaaS", tag: "Scalable MVPs", icon: Building2 },
  { name: "E-Commerce & Retail", tag: "Online Storefronts", icon: ShoppingBag },
  { name: "Education & Ed-Tech", tag: "Learning Platforms", icon: GraduationCap },
  { name: "Healthcare & Med-Tech", tag: "Digital Care", icon: HeartPulse },
  { name: "Fintech & Banking", tag: "Secure Systems", icon: Landmark },
  { name: "Logistics & Supply", tag: "Smart Tracking", icon: Truck },
  { name: "Enterprise Cloud", tag: "Cloud & DevOps", icon: Cloud },
];

function CountUp({ target, suffix = "", delay = 0 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let timer;
    let rafId;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return;
        started.current = true;

        timer = setTimeout(() => {
          const duration = 1400;
          const start = performance.now();

          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) {
              rafId = requestAnimationFrame(tick);
            }
          };

          rafId = requestAnimationFrame(tick);
        }, delay);

        observer.disconnect();
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(rafId);
    };
  }, [target, delay]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function TrustBar() {
  return (
    <section className="relative w-full bg-brand-surface py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-brand-earth/15 overflow-hidden">
      {/* Box / Grid Pattern + Soft Logo-Derived Ambient Glows for Glassmorphism Refraction */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(15,76,92,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,76,92,0.06)_1px,transparent_1px)] bg-[size:32px_32px]" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-16 left-1/4 h-56 w-56 rounded-full bg-brand-gold/25 blur-3xl" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 h-56 w-56 rounded-full bg-brand-teal/15 blur-3xl" />
        <div className="absolute -bottom-16 left-1/2 h-48 w-64 -translate-x-1/2 rounded-full bg-brand-earth/15 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto space-y-8 sm:space-y-10">
        {/* 4 Metric Counters in Increasing Order */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {metrics.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="group flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 sm:gap-4 rounded-2xl bg-white/60 backdrop-blur-xl backdrop-saturate-150 border border-white/80 ring-1 ring-brand-teal/10 p-4 sm:p-5 shadow-[0_8px_32px_rgba(15,76,92,0.08)] hover:bg-white/75 hover:ring-brand-gold/50 hover:-translate-y-0.5 transition-all duration-300"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gold/20 backdrop-blur-md text-brand-earth border border-brand-gold/30 group-hover:bg-brand-gold/30 transition-colors">
                  <Icon className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-teal tabular-nums">
                    <CountUp target={item.value} suffix={item.suffix} delay={item.delay} />
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-slate-700 mt-0.5">
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Scrolling Client & Industry Strip */}
        <div className="space-y-3">
          <p className="text-center text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-brand-earth">
            Trusted by Growing Teams Across Industries
          </p>

          <div className="relative overflow-hidden py-5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="animate-trust-marquee flex w-max gap-4 sm:gap-5 items-center">
              {[...trustedSectors, ...trustedSectors].map((sector, idx) => {
                const Icon = sector.icon;
                return (
                  <div
                    key={`${sector.name}-${idx}`}
                    className="group relative inline-flex items-center gap-3.5 rounded-2xl bg-white/60 backdrop-blur-xl backdrop-saturate-150 border border-white/80 ring-1 ring-brand-teal/10 px-4 py-3 shadow-[0_8px_24px_rgba(15,76,92,0.06)] hover:scale-110 hover:z-20 hover:bg-white/90 hover:ring-brand-gold/60 hover:shadow-[0_16px_36px_rgba(15,76,92,0.14)] transition-all duration-300 ease-out cursor-pointer whitespace-nowrap"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-teal/10 text-brand-teal border border-brand-teal/15 group-hover:bg-brand-gold/25 group-hover:text-brand-earth transition-colors">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="text-left">
                      <p className="text-xs sm:text-sm font-bold text-brand-teal leading-tight">
                        {sector.name}
                      </p>
                      <p className="text-[11px] font-medium text-brand-earth/90 mt-0.5">
                        {sector.tag}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
