import React from "react";
import LineSpiral from "@/components/ui/LineSpiral";
import TextSequence from "@/UI/Homeanimation";
import { ArrowRight, Phone } from "lucide-react";
import { Link } from "react-router";

export function VortexDemo() {
  return (
    <section className="relative w-full min-h-screen bg-brand-dark overflow-hidden flex items-center justify-center pt-24 pb-12 lg:py-12">
      {/* LineSpiral WebGL Background */}
      <div className="absolute inset-0 z-0">
        <LineSpiral
          colors={["#f2f5ff", "#ec4899", "#84cc16"]}
          lines={5}
          layers={3}
          twist={1}
          speed={1}
          spin={0.2}
          streaks={0.6}
          glow={0.6}
          mouseInteraction={true}
          clickBurst={true}
        />
      </div>

      {/* Subtle radial scrim for crisp text contrast */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.25)_55%,transparent_85%)]" />

      {/* Hero Foreground Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 md:px-10 w-full max-w-6xl mx-auto text-center">
        <TextSequence />

        <p className="text-white/85 text-sm sm:text-base md:text-xl max-w-2xl mt-5 font-medium">
          We design and engineer scalable web, mobile, and AI products.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/25 px-6 py-3 text-xs md:text-sm font-bold text-white hover:bg-white hover:text-slate-950 transition-all duration-200"
          >
            <span>See Our Work</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-brand-gold hover:bg-brand-gold-hover px-6 py-3 text-xs md:text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition-all duration-200"
          >
            <Phone className="w-4 h-4" />
            <span>Book a Call</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
