"use client";
import React from "react";
import { Users } from "lucide-react";

// Swap this path when your real team group photo is ready in public/TechIMG/
const TEAM_HERO_IMAGE = "/TechIMG/Businesses Trust SDH_result1.webp";

export function SparklesPreview() {
  return (
    <section className="relative w-full min-h-[65vh] md:min-h-[75vh] bg-brand-dark text-white flex items-end md:items-center justify-center overflow-hidden pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      {/* Team / Studio Photo Background */}
      <img
        src={TEAM_HERO_IMAGE}
        alt="Nitya Sundaram Productions team"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/65 to-brand-dark/45" />

      {/* Foreground Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center rounded-3xl bg-slate-950/55 backdrop-blur-md border border-white/15 px-6 py-8 sm:px-10 sm:py-12 shadow-2xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-gold mb-4">
          <Users className="w-3.5 h-3.5" />
          About Nitya Sundaram Productions
        </span>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Where Vision Meets{" "}
          <span className="text-brand-gold">Precision</span>
        </h1>

        <p className="mt-4 text-sm sm:text-base md:text-xl text-slate-200 max-w-2xl mx-auto">
          A purpose-driven creative and technology studio crafting scalable digital systems.
        </p>
      </div>
    </section>
  );
}
