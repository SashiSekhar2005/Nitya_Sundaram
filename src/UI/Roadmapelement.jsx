import React from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  PenTool,
  Rocket,
  TrendingUp,
} from "lucide-react";

const stages = [
  {
    step: "01",
    title: "Discovery",
    duration: "1 week",
    icon: Compass,
    image: "/TechIMG/culture-standup.jpg",
    deliverables: [
      "Project goals & scope map",
      "Technical architecture plan",
      "Milestone timeline",
      "Fixed-scope proposal",
    ],
  },
  {
    step: "02",
    title: "Design & Prototype",
    duration: "1–2 weeks",
    icon: PenTool,
    image: "/TechIMG/culture-workshop.jpg",
    deliverables: [
      "User flow wireframes",
      "Interactive UI prototype",
      "Brand & color tokens",
      "Design review sign-off",
    ],
  },
  {
    step: "03",
    title: "Build & Integrate",
    duration: "2–6 weeks",
    icon: Code2,
    image: "/TechIMG/culture-coding.jpg",
    deliverables: [
      "Responsive frontend build",
      "Secure APIs & database",
      "Weekly demo check-ins",
      "Live staging preview",
    ],
  },
  {
    step: "04",
    title: "Test & Launch",
    duration: "1 week",
    icon: Rocket,
    image: "/TechIMG/culture-celebration.jpg",
    deliverables: [
      "Cross-device QA report",
      "Speed & SEO optimization",
      "Cloud & SSL deployment",
      "Handover & docs",
    ],
  },
  {
    step: "05",
    title: "Grow & Support",
    duration: "Ongoing",
    icon: TrendingUp,
    image: "/TechIMG/Dashbord_result1.webp",
    deliverables: [
      "24/7 uptime monitoring",
      "Analytics & SEO tuning",
      "Priority maintenance",
      "Feature iteration sprints",
    ],
  },
];

const tiers = [
  {
    name: "Starter",
    price: "from ₹25,000",
    subtitle: "Best for business websites & fast launches.",
    featured: false,
    features: [
      "Up to 5 custom responsive pages",
      "Mobile-first UI/UX & glassmorphism",
      "Technical SEO & speed setup",
      "Contact form + WhatsApp integration",
      "1 month post-launch support",
    ],
  },
  {
    name: "Business",
    price: "from ₹65,000",
    subtitle: "Best for custom web apps, e-commerce & MVPs.",
    featured: true,
    features: [
      "Custom React frontend + Node/API backend",
      "Admin dashboard & user authentication",
      "Payment gateway, CRM & email sync",
      "Security hardening & QA test report",
      "3 months priority support",
    ],
  },
  {
    name: "Enterprise",
    price: "from ₹1,50,000",
    subtitle: "Best for mobile apps, AI workflows & scale.",
    featured: false,
    features: [
      "Full-stack web + iOS/Android or AI modules",
      "Multi-role permissions & live analytics",
      "AWS/GCP cloud + automated CI/CD",
      "Load testing & dedicated project lead",
      "6 months SLA & growth partnership",
    ],
  },
];

function Roadmaproduction() {
  return (
    <section
      id="approach"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-brand-surface text-slate-900 border-b border-brand-earth/15 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="inline-flex items-center rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-earth mb-3">
            Delivery Roadmap
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-teal">
            Stage-by-Stage Clarity
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Every stage comes with a clear timeline and tangible deliverables you can review.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          {stages.map((stage) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.step}
                className="group flex flex-col justify-between rounded-3xl bg-white/80 backdrop-blur-xl border border-white/90 ring-1 ring-brand-earth/15 overflow-hidden shadow-[0_8px_28px_rgba(15,76,92,0.06)] hover:ring-brand-gold/60 hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="relative h-36 w-full overflow-hidden bg-slate-900">
                    <img
                      src={stage.image}
                      alt={stage.title}
                      loading="lazy"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 text-brand-teal shadow-sm">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-brand-gold px-2.5 py-0.5 text-[11px] font-bold text-slate-950">
                      <Clock className="w-3 h-3" />
                      {stage.duration}
                    </span>
                  </div>

                  <div className="p-5">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-brand-earth">
                      Stage {stage.step}
                    </p>
                    <h3 className="text-lg font-bold text-brand-teal mt-0.5">
                      {stage.title}
                    </h3>

                    <p className="mt-4 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      What you receive
                    </p>
                    <ul className="space-y-2">
                      {stage.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-slate-700"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-teal shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section
      id="pricing"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-brand-earth/15"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <span className="inline-flex items-center rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-earth mb-3">
            Starting Investment
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-teal">
            Transparent Pricing Tiers
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Milestone-based pricing with clear deliverables—choose a starting tier or request a custom quote.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-8 transition-all duration-300 ${
                tier.featured
                  ? "bg-brand-dark text-white ring-2 ring-brand-gold shadow-2xl"
                  : "bg-brand-surface text-slate-900 border border-brand-earth/15 shadow-sm hover:ring-2 hover:ring-brand-gold/50"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3
                    className={`text-xl font-bold ${
                      tier.featured ? "text-white" : "text-brand-teal"
                    }`}
                  >
                    {tier.name}
                  </h3>
                  {tier.featured && (
                    <span className="rounded-full bg-brand-gold px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-slate-950">
                      Most Popular
                    </span>
                  )}
                </div>

                <p
                  className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
                    tier.featured ? "text-brand-gold" : "text-brand-teal"
                  }`}
                >
                  {tier.price}
                </p>
                <p
                  className={`mt-2 text-xs sm:text-sm ${
                    tier.featured ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {tier.subtitle}
                </p>

                <ul className="mt-6 pt-6 border-t border-current/10 space-y-3">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className={`flex items-start gap-2.5 text-sm ${
                        tier.featured ? "text-slate-200" : "text-slate-700"
                      }`}
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          tier.featured ? "text-brand-gold" : "text-brand-teal"
                        }`}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/contact"
                className={`mt-8 inline-flex items-center justify-center gap-2 w-full rounded-full py-3 px-5 text-sm font-bold transition-colors ${
                  tier.featured
                    ? "bg-brand-gold hover:bg-brand-gold-hover text-slate-950"
                    : "bg-brand-teal hover:bg-brand-teal-light text-white"
                }`}
              >
                <span>Get Exact Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export { Roadmaproduction, Pricing };
