import React from "react";
import { Link } from "react-router";
import {
  ArrowUpRight,
  Building2,
  Factory,
  Film,
  GraduationCap,
  HeartPulse,
  Landmark,
  Plane,
  Rocket,
  ShoppingBag,
  Truck,
} from "lucide-react";

const INDUSTRIES = [
  {
    title: "Startups & SaaS",
    example: "SaaS MVP & analytics portal",
    status: "Featured Work",
    ready: false,
    link: "/work",
    image: "/TechIMG/Dashbord_result1.webp",
    icon: Rocket,
  },
  {
    title: "E-Commerce & Retail",
    example: "Omnichannel D2C storefront",
    status: "Featured Work",
    ready: false,
    link: "/work",
    image: "/TechIMG/Businesses Trust SDH_result1.webp",
    icon: ShoppingBag,
  },
  {
    title: "Healthcare & Med-Tech",
    example: "Hospital appointment app",
    status: "Featured Work",
    ready: false,
    link: "/work",
    image: "/TechIMG/culture-workshop.jpg",
    icon: HeartPulse,
  },
  {
    title: "Logistics & Supply Chain",
    example: "Logistics tracking dashboard",
    status: "Featured Work",
    ready: false,
    link: "/work",
    image: "/TechIMG/culture-coding.jpg",
    icon: Truck,
  },
  {
    title: "Education & Ed-Tech",
    example: "Interactive LMS & quiz app",
    status: "Ready to build",
    ready: true,
    link: "/contact",
    image: "/TechIMG/culture-standup.jpg",
    icon: GraduationCap,
  },
  {
    title: "Manufacturing",
    example: "Factory inventory & QA tracker",
    status: "Ready to build",
    ready: true,
    link: "/contact",
    image: "/TechIMG/Dashbord_result1.webp",
    icon: Factory,
  },
  {
    title: "Fintech & Banking",
    example: "Digital KYC & ledger portal",
    status: "Ready to build",
    ready: true,
    link: "/contact",
    image: "/TechIMG/Businesses Trust SDH.jpg",
    icon: Landmark,
  },
  {
    title: "Real Estate",
    example: "Property listing & lead CRM",
    status: "Ready to build",
    ready: true,
    link: "/contact",
    image: "/TechIMG/culture-celebration.jpg",
    icon: Building2,
  },
  {
    title: "Media & Entertainment",
    example: "Creator streaming & OTT hub",
    status: "Ready to build",
    ready: true,
    link: "/contact",
    image: "/TechIMG/culture-workshop.jpg",
    icon: Film,
  },
  {
    title: "Travel & Tourism",
    example: "Hotel & itinerary booking app",
    status: "Ready to build",
    ready: true,
    link: "/contact",
    image: "/TechIMG/Businesses Trust SDH_result1.webp",
    icon: Plane,
  },
];

const Sca = () => {
  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-brand-surface border-y border-brand-earth/15 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <span className="inline-flex items-center rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-earth mb-3">
            Industries We Serve
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-teal">
            Built for Every Sector
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Explore active solutions or launch a tailored product in your industry.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
          {INDUSTRIES.map((industry) => {
            const Icon = industry.icon;
            return (
              <Link
                to={industry.link}
                key={industry.title}
                className="group relative flex flex-col justify-between min-h-[230px] rounded-2xl overflow-hidden border border-white/80 ring-1 ring-brand-earth/15 shadow-md hover:-translate-y-1 hover:ring-brand-gold/70 transition-all duration-300"
              >
                <img
                  src={industry.image}
                  alt={industry.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-slate-950/35" />

                {/* Top row: Icon + Status badge */}
                <div className="relative z-10 p-4 flex items-center justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur-md border border-white/20 text-white">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      industry.ready
                        ? "bg-brand-gold text-slate-950"
                        : "bg-white/20 backdrop-blur-md text-white border border-white/25"
                    }`}
                  >
                    {industry.status}
                  </span>
                </div>

                {/* Bottom text */}
                <div className="relative z-10 p-4 text-white">
                  <h3 className="text-base font-bold leading-snug group-hover:text-brand-gold transition-colors flex items-center justify-between gap-1">
                    <span>{industry.title}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 opacity-75 group-hover:opacity-100" />
                  </h3>
                  <p className="mt-1 text-xs text-slate-300 line-clamp-1">
                    {industry.example}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Sca;
