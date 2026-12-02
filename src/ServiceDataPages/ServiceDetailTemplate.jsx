import React from "react";
import { Link } from "react-router";
import { Helmet } from "react-helmet-async";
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
  Star,
  TrendingUp,
} from "lucide-react";
import { Compare } from "@/components/ui/compare";
import Faqs from "@/Textanimation.jsx/Faqs";

const processSteps = [
  { number: "01", title: "Discover", caption: "Clarify goals fast", icon: Compass },
  { number: "02", title: "Design", caption: "Prototype user flows", icon: PenTool },
  { number: "03", title: "Build", caption: "Engineer scalable code", icon: Code2 },
  { number: "04", title: "Launch", caption: "Deploy with confidence", icon: Rocket },
  { number: "05", title: "Grow", caption: "Optimize and scale", icon: TrendingUp },
];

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
      <section className="relative min-h-[60vh] md:min-h-[70vh] bg-brand-dark text-white flex items-center justify-center overflow-hidden pt-24 pb-14 px-4 sm:px-6 lg:px-8">
        <img
          src={heroImage}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/75 to-brand-dark/55" />

        <div className="relative z-10 max-w-4xl mx-auto text-center rounded-3xl bg-slate-950/55 backdrop-blur-md border border-white/15 px-6 py-8 sm:px-10 sm:py-12 shadow-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-gold mb-4">
            {badge}
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
            {title}
          </h1>
          <p className="mt-4 text-sm sm:text-base md:text-xl text-slate-200 max-w-2xl mx-auto line-clamp-2">
            {subtitle}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-brand-gold hover:bg-brand-gold-hover px-6 py-3 text-xs sm:text-sm font-bold text-slate-950 shadow-lg transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Book a Free Call</span>
            </Link>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 px-6 py-3 text-xs sm:text-sm font-semibold text-white transition-colors"
            >
              <span>See Our Work</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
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

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Project 1: Before / After Compare Slider */}
            {compareProject && (
              <div className="rounded-3xl bg-brand-surface border border-brand-earth/15 p-5 sm:p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-earth bg-brand-earth-soft px-3 py-1 rounded-full">
                      Before / After
                    </span>
                    <span className="text-xs font-semibold text-brand-teal">
                      Slide to Compare
                    </span>
                  </div>
                  <div className="h-56 sm:h-72 w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-900">
                    <Compare
                      firstImage={compareProject.beforeImage}
                      secondImage={compareProject.afterImage}
                      className="w-full h-full"
                      slideMode="hover"
                    />
                  </div>
                </div>
                <div className="mt-5">
                  <h3 className="text-lg sm:text-xl font-bold text-brand-teal">
                    {compareProject.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 line-clamp-2">
                    {compareProject.summary}
                  </p>
                </div>
              </div>
            )}

            {/* Project 2: Device Mockup Card */}
            {mockupProject && (
              <div className="rounded-3xl bg-brand-surface border border-brand-earth/15 p-5 sm:p-6 shadow-sm flex flex-col justify-between">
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
                  <div className="relative h-56 sm:h-72 flex items-center justify-center rounded-2xl bg-gradient-to-br from-slate-900 to-brand-teal p-4 overflow-hidden">
                    <div className="w-[82%] rounded-t-xl border border-slate-700 bg-slate-950 p-1.5 shadow-xl">
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-md">
                        <img
                          src={mockupProject.image}
                          alt={mockupProject.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                    <div className="absolute right-4 bottom-3 w-[24%] max-w-[82px] rounded-xl border-2 border-slate-800 bg-slate-950 p-1 shadow-2xl">
                      <div className="aspect-[9/16] w-full overflow-hidden rounded-md">
                        <img
                          src={mockupProject.image}
                          alt={`${mockupProject.title} mobile`}
                          loading="lazy"
                          className="h-full w-full object-cover"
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
            <div className="flex flex-wrap gap-2.5 pt-2">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-xl bg-brand-surface border border-brand-earth/15 px-4 py-2 text-xs sm:text-sm font-bold text-brand-teal shadow-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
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
