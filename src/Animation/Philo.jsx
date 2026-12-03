"use client";
import React from "react";
import { Users } from "lucide-react";
import MagicRings from "@/components/ui/MagicRings";

export function SparklesPreview() {
  return (
    <section className="relative w-full min-h-[70vh] sm:min-h-[75vh] md:min-h-[90vh] bg-brand-dark text-white flex items-center justify-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20 px-4 sm:px-6 lg:px-8">
      {/* MagicRings WebGL2 Background covering the full section */}
      <div className="absolute inset-0 z-0">
        <MagicRings
          color="#A855F7"
          colorTwo="#6366F1"
          motion="pulse"
          ringCount={10}
          baseRadius={0.28}
          radiusStep={0.14}
          expansion={0.14}
          taper={1.08}
          speed={1}
          lineThickness={2}
          glow={1.1}
          hoverScale={1.2}
          followMouse={true}
          mouseInfluence={0.15}
          parallax={0.05}
          clickBurst={true}
        />
      </div>

      {/* Subtle radial scrim for crisp centered text legibility */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,rgba(6,6,11,0.48)_0%,rgba(6,6,11,0.18)_60%,rgba(6,6,11,0.55)_100%)]" />

      {/* Foreground Hero Content (centered, mobile responsive) */}
      <div className="pointer-events-none relative z-10 w-full max-w-4xl mx-auto text-center px-2 sm:px-6 py-6 sm:py-10">
        

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)]">
          Where Vision Meets{" "}
          <span className="text-brand-gold">Precision</span>
        </h1>

        <p className="mt-4 text-sm sm:text-base md:text-xl text-white/95 font-medium max-w-xl sm:max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
          A purpose-driven creative and technology studio crafting scalable digital systems.
        </p>
      </div>
    </section>
  );
}
