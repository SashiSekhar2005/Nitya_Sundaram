import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { Helmet } from "react-helmet-async";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Compass,
  PenTool,
  Phone,
  Quote,
  Rocket,
  Sparkles,
  Star,
  TrendingUp,
} from "lucide-react";
import Faqs from "@/Textanimation.jsx/Faqs";

const processSteps = [
  { number: "01", title: "Discover", caption: "Clarify goals fast", icon: Compass },
  { number: "02", title: "Design", caption: "Prototype user flows", icon: PenTool },
  { number: "03", title: "Build", caption: "Engineer scalable code", icon: Code2 },
  { number: "04", title: "Launch", caption: "Deploy with confidence", icon: Rocket },
  { number: "05", title: "Grow", caption: "Optimize and scale", icon: TrendingUp },
];

function ProjectShowcaseCard({ project }) {
  const [view, setView] = useState("after");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setView((prev) => (prev === "after" ? "before" : "after"));
    }, 3400);
    return () => clearInterval(timer);
  }, [paused]);

  const activeImage = view === "before" ? project.beforeImage : project.afterImage;

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="rounded-3xl bg-brand-surface border border-brand-earth/15 p-5 sm:p-6 shadow-sm hover:shadow-md hover:border-brand-gold/40 transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-earth bg-brand-earth-soft px-3 py-1 rounded-full">
            <Sparkles className="w-3 h-3 text-brand-gold" />
            Transformation
          </span>

          <div className="inline-flex items-center rounded-full bg-white border border-brand-earth/15 p-0.5 shadow-xs">
            {["before", "after"].map((mode) => {
              const active = view === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setView(mode)}
                  className={`relative px-3 py-1 text-[11px] font-bold uppercase tracking-wide rounded-full transition-colors cursor-pointer ${active ? "text-slate-950" : "text-slate-500 hover:text-brand-teal"
                    }`}
                >
                  {active && (
                    <motion.span
                      layoutId={`toggle-${project.title}`}
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-brand-gold"
                    />
                  )}
                  <span className="relative z-10">{mode}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-950">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, scale: 1.06, clipPath: "inset(0 100% 0 0)" }}
              animate={{ opacity: 1, scale: 1, clipPath: "inset(0 0% 0 0)" }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <img
                src={activeImage}
                alt={`${project.title} - ${view}`}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/75 to-transparent" />
            </motion.div>
          </AnimatePresence>

          <div className="pointer-events-none absolute left-3 bottom-3 z-10">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur-md border ${view === "after"
                ? "bg-brand-gold/90 text-slate-950 border-brand-gold"
                : "bg-slate-900/80 text-white border-white/20"
                }`}
            >
              {view === "after" ? "After · Live Solution" : "Before · Legacy State"}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <h3 className="text-lg sm:text-xl font-bold text-brand-teal">
          {project.title}
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-slate-600 line-clamp-2">
          {project.summary}
        </p>
      </div>
    </div>
  );
}

function AnimatedTechStack({ items = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    if (hoveredIndex !== null || items.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 1800);
    return () => clearInterval(timer);
  }, [hoveredIndex, items.length]);

  const highlighted = hoveredIndex !== null ? hoveredIndex : activeIndex;

  return (
    <div className="flex flex-wrap gap-2.5 pt-2">
      {items.map((tech, idx) => {
        const isActive = idx === highlighted;
        return (
          <motion.span
            key={tech}
            initial={{ opacity: 0, y: 14, scale: 0.92 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.35,
              delay: idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -4, scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
            className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold border transition-all duration-300 cursor-default select-none ${isActive
              ? "bg-brand-gold/15 border-brand-gold text-brand-teal shadow-md shadow-amber-500/15"
              : "bg-brand-surface border-brand-earth/15 text-brand-teal shadow-xs hover:border-brand-gold/60"
              }`}
          >
            <span
              className={`h-2 w-2 rounded-full transition-all duration-300 ${isActive
                ? "bg-brand-gold scale-110 shadow-[0_0_8px_rgba(229,169,60,0.8)]"
                : "bg-brand-teal/30"
                }`}
            />
            <span>{tech}</span>
          </motion.span>
        );
      })}
    </div>
  );
}

export default function ServiceDetailTemplate({
  seo,
  badge,
  title,
  subtitle,
  heroImage = "/TechIMG/Dashbord_result1.webp",
  whatYouGet = [],
  compareProject,
  mockupProject,
  techStack = [],
  testimonial,
  ctaTitle = "Ready to build your next project?",
  faqs = [],
}) {
  return (
    <div className="bg-brand-surface text-slate-900">
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta name="keywords" content={seo.keywords} />
        <meta name="author" content="Nitya Sundaram Productions" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      {/* 1. Hero Image */}
      <section className="relative min-h-[75vh] sm:min-h-[84vh] lg:min-h-[90vh] bg-brand-dark text-white flex items-center overflow-hidden pt-20 pb-14 px-4 sm:px-6 lg:px-8">
        <img
          src={heroImage}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-dark/90 via-brand-dark/55 to-brand-dark/15" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-transparent to-transparent" />

        <div className="relative z-20 max-w-7xl mx-auto w-full pt-2 pb-8 sm:pt-4 sm:pb-10">
          <motion.div
            key={title}
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1 } },
            }}
            className="max-w-2xl text-left"
          >
            <motion.h1
              variants={{
                hidden: { opacity: 0, x: -24 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
              }}
              className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)]"
            >
              {(() => {
                const words = String(title || "").trim().split(" ");
                if (words.length <= 2) return title;
                const head = words.slice(0, -2).join(" ");
                const tail = words.slice(-2).join(" ");
                return (
                  <>
                    {head}{" "}
                    <span className="text-brand-gold">{tail}</span>
                  </>
                );
              })()}
            </motion.h1>

            <motion.p
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
              }}
              className="mt-4 text-sm sm:text-base md:text-xl text-white/95 font-medium max-w-xl line-clamp-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
            >
              {subtitle}
            </motion.p>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 14 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
              }}
              className="mt-7 flex flex-wrap items-center justify-start gap-3"
            >
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-brand-gold hover:bg-brand-gold-hover px-6 py-3 text-xs sm:text-sm font-bold text-slate-950 shadow-lg transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Book a Free Call</span>
              </Link>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 px-6 py-3 text-xs sm:text-sm font-semibold text-white backdrop-blur-sm transition-colors"
              >
                <span>See Our Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. What You Get (4 Icons) */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-brand-surface border-b border-brand-earth/15">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="inline-flex items-center rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-earth mb-3">
              What You Get
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-brand-teal">
              Built for Outcomes
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whatYouGet.slice(0, 4).map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white/80 backdrop-blur-xl border border-white/90 ring-1 ring-brand-earth/15 p-6 shadow-[0_8px_28px_rgba(15,76,92,0.05)] hover:ring-brand-gold/60 hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gold/20 border border-brand-gold/35 text-brand-earth mb-4">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-brand-teal">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. 2 Sample Projects (Before/After Slider + Device Mockup) */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white border-b border-brand-earth/15">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="inline-flex items-center rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-earth mb-3">
              Sample Projects
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-brand-teal">
              Proof in Execution
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Project 1: Animated Before / After Showcase */}
            {compareProject && <ProjectShowcaseCard project={compareProject} />}

            {/* Project 2: Device Mockup Card */}
            {mockupProject && (
              <div className="rounded-3xl bg-brand-surface border border-brand-earth/15 p-5 sm:p-6 shadow-sm hover:shadow-md hover:border-brand-gold/40 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-earth bg-brand-earth-soft px-3 py-1 rounded-full">
                      {mockupProject.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-teal">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold" />
                      {mockupProject.metric}
                    </span>
                  </div>

                  {/* Laptop + Phone Mockup */}
                  <div className="relative aspect-[16/10] w-full flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-brand-teal p-5 sm:p-7 overflow-hidden">
                    <div className="w-[76%] max-w-[400px] flex flex-col items-center">
                      <div className="w-full rounded-t-xl border border-slate-700/90 bg-slate-950 p-1.5 shadow-2xl">
                        <div className="aspect-[16/10] w-full overflow-hidden rounded-md bg-slate-900">
                          <img
                            src={mockupProject.image}
                            alt={mockupProject.title}
                            loading="lazy"
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                      </div>
                      <div className="h-2 w-[108%] rounded-b-lg bg-gradient-to-b from-slate-500 to-slate-700 shadow-lg" />
                    </div>

                    <div className="absolute right-4 bottom-3 sm:right-6 sm:bottom-4 w-[18%] max-w-[74px] rounded-xl border-2 border-slate-700 bg-slate-950 p-1 shadow-2xl">
                      <div className="mx-auto mb-1 h-0.5 w-5 rounded-full bg-slate-700" />
                      <div className="aspect-[9/16] w-full overflow-hidden rounded-md bg-slate-900">
                        <img
                          src={mockupProject.image}
                          alt={`${mockupProject.title} mobile`}
                          loading="lazy"
                          className="h-full w-full object-cover object-left-top"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <h3 className="text-lg sm:text-xl font-bold text-brand-teal">
                    {mockupProject.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 line-clamp-2">
                    {mockupProject.summary}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Process (5 Icons) */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-brand-surface border-b border-brand-earth/15">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="inline-flex items-center rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-earth mb-3">
              Our Process
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-brand-teal">
              5 Steps to Launch
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {processSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="rounded-2xl bg-white/80 backdrop-blur-xl border border-white/90 ring-1 ring-brand-earth/15 p-5 text-center shadow-xs"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gold/20 text-brand-earth border border-brand-gold/30 mb-3">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="text-base font-bold text-brand-teal">{step.title}</h3>
                  <p className="mt-1 text-xs text-slate-600">{step.caption}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Tech Logos + 6. 1 Testimonial */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Tech Logos */}
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-earth">
              Tech Stack
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-teal">
              Tools We Build With
            </h2>
            <AnimatedTechStack items={techStack} />
          </div>

          {/* 1 Testimonial */}
          {testimonial && (
            <div className="lg:col-span-6 rounded-3xl bg-brand-surface border border-brand-earth/15 p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1 text-brand-gold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <Quote className="w-5 h-5 text-brand-earth/60" />
              </div>
              <p className="text-sm sm:text-base font-medium text-slate-700 leading-relaxed">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="mt-5 pt-4 border-t border-brand-earth/15 flex items-center gap-3">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  loading="lazy"
                  className="h-11 w-11 rounded-full object-cover ring-2 ring-brand-gold/50"
                />
                <div>
                  <p className="text-sm font-bold text-brand-teal">{testimonial.name}</p>
                  <p className="text-xs font-medium text-brand-earth">{testimonial.role}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 7. CTA Banner */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-brand-surface border-t border-brand-earth/15">
        <div className="max-w-4xl mx-auto rounded-3xl bg-white/85 backdrop-blur-xl border border-white ring-1 ring-brand-earth/15 p-8 sm:p-10 text-center shadow-lg">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-teal">
            {ctaTitle}
          </h2>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-brand-gold hover:bg-brand-gold-hover px-6 py-3 text-sm font-bold text-slate-950 transition-colors"
            >
              <span>Get Exact Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+918637200635"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-brand-teal/25 px-6 py-3 text-sm font-semibold text-brand-teal hover:bg-brand-teal hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>+91 8637200635</span>
            </a>
          </div>
        </div>
      </section>

      {/* Collapsed FAQ */}
      {faqs.length > 0 && <Faqs faqs={faqs} />}
    </div>
  );
}
