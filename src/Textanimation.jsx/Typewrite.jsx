"use client";
import React from "react";
import { Link } from "react-router";
import { ArrowRight, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppButton";

export function Typewriter() {
  return (
    <section className="relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-brand-dark">
      {/* Photo Background + Deep Teal/Dark Overlay */}
      <img
        src="/TechIMG/Businesses Trust SDH_result1.webp"
        alt="Collaborate with Nitya Sundaram Productions"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-dark/90 via-brand-teal/80 to-brand-dark/90" />

      {/* Frosted Glass CTA Card */}
      <div className="relative z-10 max-w-4xl mx-auto rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_16px_48px_rgba(0,0,0,0.35)] px-6 py-12 md:px-12 md:py-16 text-center text-white">
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-gold mb-4">
          Ready to Start?
        </span>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
          Have an idea?{" "}
          <span className="text-brand-gold">Let&apos;s build it.</span>
        </h2>

        <p className="mt-4 text-sm sm:text-base md:text-lg text-slate-200 max-w-xl mx-auto">
          Share your goals with us—we reply within 24 hours with a clear plan.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <Link
            to="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-brand-gold hover:bg-brand-gold-hover px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition-all duration-200"
          >
            <span>Get a Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <a
            href="tel:+918637200635"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200"
          >
            <Phone className="w-4 h-4 text-brand-gold" />
            <span>Call +91 8637200635</span>
          </a>

          <a
            href="https://wa.me/918637200635"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/40 px-6 py-3.5 text-sm font-semibold text-emerald-100 transition-all duration-200"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
