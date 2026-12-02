"use client";
import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CheckCircle2, Phone, X } from "lucide-react";

export const products = [
  {
    id: "enterprise-analytics",
    title: "Enterprise Analytics & Ops Portal",
    industry: "SaaS & Analytics",
    summary: "Unified real-time KPI dashboard replacing 4 disconnected spreadsheets.",
    challenge:
      "Leadership lacked live visibility across regional sales, inventory, and team performance.",
    solution:
      "Built a role-based React & Node.js analytics portal with automated daily reports and mobile alerts.",
    result: "Reduced weekly reporting time by 70% across operations.",
    stack: ["React", "Node.js", "PostgreSQL", "Tailwind CSS"],
    serviceLink: "/services/softwaredevelpoment",
    screenImage: "/TechIMG/Dashbord_result1.webp",
    accent: "from-brand-teal to-cyan-700",
    mobileAccent: "bg-brand-teal",
  },
  {
    id: "ai-assistant",
    title: "AI Customer Support & Lead Bot",
    industry: "AI & Automation",
    summary: "24/7 multilingual assistant qualifying leads and resolving common queries.",
    challenge:
      "High volume of repetitive inquiries delayed response times for qualified prospects.",
    solution:
      "Trained a custom LLM workflow integrated with CRM webhooks and instant human handoff.",
    result: "Cut first-response time to under 5 seconds around the clock.",
    stack: ["Python", "LLM APIs", "React", "FastAPI"],
    serviceLink: "/services/ai&ml",
    screenImage: "/TechIMG/Businesses Trust SDH_result1.webp",
    accent: "from-purple-700 to-indigo-800",
    mobileAccent: "bg-purple-700",
  },
  {
    id: "b2b-commerce",
    title: "Omnichannel D2C & B2B Storefront",
    industry: "E-Commerce & Retail",
    summary: "High-speed storefront with bulk ordering, GST invoicing, and live stock sync.",
    challenge:
      "Slow legacy catalog pages caused high mobile bounce rates and manual order entry.",
    solution:
      "Engineered a mobile-first storefront with instant search, razor-fast checkout, and ERP sync.",
    result: "Improved mobile checkout completion and streamlined order dispatch.",
    stack: ["React", "Express", "MongoDB", "Payment Gateway"],
    serviceLink: "/services/websitedevelopment",
    screenImage: "/TechIMG/Dashbord_result1.webp",
    accent: "from-brand-earth to-amber-700",
    mobileAccent: "bg-brand-earth",
  },
  {
    id: "patient-care-app",
    title: "Patient Booking & Telehealth App",
    industry: "Healthcare & Med-Tech",
    summary: "Mobile appointment booking, digital prescriptions, and clinic queue tracking.",
    challenge:
      "Patients faced long phone wait times and manual paper scheduling at clinics.",
    solution:
      "Delivered cross-platform mobile apps for patients and doctors with automated SMS reminders.",
    result: "Streamlined clinic check-ins and reduced missed appointments.",
    stack: ["React Native", "Node.js", "REST APIs", "Cloud Storage"],
    serviceLink: "/services/appdevelopment",
    screenImage: "/TechIMG/Businesses Trust SDH_result1.webp",
    accent: "from-emerald-700 to-teal-800",
    mobileAccent: "bg-emerald-700",
  },
  {
    id: "growth-engine",
    title: "SEO & Performance Growth Engine",
    industry: "Digital Marketing",
    summary: "Technical SEO overhaul, landing pages, and conversion-focused ad funnels.",
    challenge:
      "Strong offline reputation wasn't translating into organic search traffic or inbound leads.",
    solution:
      "Executed Core Web Vitals optimization, schema markup, and targeted content campaigns.",
    result: "Steady growth in organic impressions and qualified discovery calls.",
    stack: ["Technical SEO", "Analytics", "Content Strategy", "Meta & Google Ads"],
    serviceLink: "/services/digitalmarketing",
    screenImage: "/TechIMG/Dashbord_result1.webp",
    accent: "from-rose-700 to-pink-800",
    mobileAccent: "bg-rose-700",
  },
  {
    id: "cloud-devops",
    title: "Zero-Downtime Cloud & CI/CD Migration",
    industry: "Cloud & DevOps",
    summary: "Automated deployments, SSL hardening, and scalable container hosting.",
    challenge:
      "Manual server updates caused deployment errors and slow page loads during traffic spikes.",
    solution:
      "Migrated workloads to auto-scaling cloud infrastructure with automated CI/CD and backups.",
    result: "99.9% uptime with automated rollbacks and faster global delivery.",
    stack: ["AWS / GCP", "Docker", "CI/CD", "Nginx"],
    serviceLink: "/services/cloud&webhosting",
    screenImage: "/TechIMG/Businesses Trust SDH_result1.webp",
    accent: "from-slate-800 to-brand-teal",
    mobileAccent: "bg-slate-800",
  },
];

function DeviceMockup({ project }) {
  return (
    <div className="relative pt-2 pb-4 px-2 flex items-end justify-center">
      {/* Laptop Mockup */}
      <div className="w-[88%] rounded-t-xl border border-slate-700/80 bg-slate-900 p-1.5 shadow-lg">
        <div className="flex items-center gap-1 px-1.5 pb-1">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400/80" />
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400/80" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
        </div>
        <div className={`relative aspect-[16/10] w-full overflow-hidden rounded-md bg-gradient-to-br ${project.accent}`}>
          <img
            src={project.screenImage}
            alt={`${project.title} desktop preview`}
            loading="lazy"
            className="h-full w-full object-cover opacity-80 mix-blend-luminosity group-hover:opacity-95 group-hover:mix-blend-normal transition-all duration-500"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        </div>
        {/* Laptop Base Lip */}
        <div className="mx-auto mt-1 h-1.5 w-[106%] -ml-[3%] rounded-b-lg bg-gradient-to-r from-slate-700 via-slate-500 to-slate-700" />
      </div>

      {/* Overlapping Phone Mockup */}
      <div className="absolute right-2 bottom-2 w-[26%] max-w-[78px] rounded-xl border-2 border-slate-800 bg-slate-950 p-1 shadow-2xl transition-transform duration-300 group-hover:-translate-y-1">
        <div className="mx-auto mb-1 h-1 w-5 rounded-full bg-slate-700" />
        <div className={`relative aspect-[9/16] w-full overflow-hidden rounded-md ${project.mobileAccent}`}>
          <img
            src={project.screenImage}
            alt={`${project.title} mobile preview`}
            loading="lazy"
            className="h-full w-full object-cover opacity-85"
          />
        </div>
      </div>
    </div>
  );
}

export function ParallaxDemo() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="work"
      className="relative w-full bg-brand-surface text-slate-900 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-brand-earth/15 overflow-hidden"
    >
      {/* Subtle Sun, Water & Earth ambient orbs for white glassmorphism refraction */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-brand-gold/15 blur-3xl" />
        <div className="absolute top-1/3 right-[-6rem] h-96 w-96 rounded-full bg-brand-teal/10 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-brand-earth/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-earth mb-3.5">
              <span className="h-2 w-2 rounded-full bg-brand-gold" />
              Our Work
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-teal leading-tight">
              Selected{" "}
              <span className="bg-gradient-to-r from-brand-teal via-brand-teal-light to-brand-earth bg-clip-text text-transparent underline decoration-brand-gold/70 decoration-4 underline-offset-8">
                Digital Solutions
              </span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              Click any project card to inspect the{" "}
              <span className="font-semibold text-brand-teal bg-brand-gold/20 px-1.5 py-0.5 rounded-md">
                challenge
              </span>
              ,{" "}
              <span className="font-semibold text-brand-teal bg-brand-gold/20 px-1.5 py-0.5 rounded-md">
                architecture
              </span>
              , and{" "}
              <span className="font-semibold text-brand-teal bg-brand-gold/20 px-1.5 py-0.5 rounded-md">
                outcome
              </span>
              .
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-full bg-brand-gold hover:bg-brand-gold-hover px-6 py-3 text-xs sm:text-sm font-bold text-slate-950 shadow-md shadow-amber-500/20 transition-all duration-200 whitespace-nowrap"
          >
            <span>Request Live Demo</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 6 Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              className="group text-left flex flex-col justify-between rounded-2xl bg-white/75 backdrop-blur-xl backdrop-saturate-150 border border-white/90 ring-1 ring-brand-earth/15 p-5 sm:p-6 shadow-[0_8px_30px_rgba(15,76,92,0.06)] hover:bg-white/95 hover:ring-brand-gold/60 hover:shadow-[0_16px_40px_rgba(229,169,60,0.16)] hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              <div>
                <DeviceMockup project={project} />

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-earth bg-brand-earth-soft px-3 py-1 rounded-full border border-brand-earth/15">
                    {project.industry}
                  </span>
                </div>

                <h3 className="mt-3 text-lg sm:text-xl font-bold text-brand-teal group-hover:text-brand-teal-light transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">
                  {project.summary}
                </p>

                <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-brand-gold/15 border border-brand-gold/30 px-2.5 py-1 text-xs font-semibold text-brand-earth">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-brand-earth" />
                  <span className="line-clamp-1">{project.result}</span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-brand-earth/10 flex items-center justify-between text-xs font-bold text-brand-teal group-hover:text-brand-earth transition-colors">
                <span>View Case Study</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white/95 backdrop-blur-xl border border-white shadow-2xl p-6 sm:p-8 text-slate-900"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-brand-earth bg-brand-earth-soft px-3 py-1 rounded-full border border-brand-earth/15">
                {selectedProject.industry}
              </span>

              <h3 className="mt-3 text-2xl sm:text-3xl font-bold text-brand-teal pr-8">
                {selectedProject.title}
              </h3>

              <div className="mt-5 rounded-2xl bg-brand-surface border border-brand-earth/15 p-4 group">
                <DeviceMockup project={selectedProject} />
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="rounded-xl bg-slate-50 p-4 border border-slate-200/80">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-earth mb-1">
                    Challenge
                  </p>
                  <p className="text-slate-600 leading-relaxed">{selectedProject.challenge}</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-4 border border-slate-200/80">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-teal mb-1">
                    Solution
                  </p>
                  <p className="text-slate-600 leading-relaxed">{selectedProject.solution}</p>
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-brand-gold/15 border border-brand-gold/30 p-4 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-earth shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-earth">
                    Outcome
                  </p>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5">
                    {selectedProject.result}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/contact"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-gold hover:bg-brand-gold-hover px-5 py-2.5 text-sm font-bold text-slate-950 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Build Something Similar</span>
                </Link>
                <Link
                  to={selectedProject.serviceLink}
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-teal/25 px-5 py-2.5 text-sm font-semibold text-brand-teal hover:bg-brand-teal hover:text-white transition-colors"
                >
                  <span>Explore Service</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
