import React from "react";
import Lightfall from "@/components/ui/Lightfall";

const partnerBrands = ["TECHPRO", "GLOBALX", "STARK", "NEXUS"];

export function BackgroundBeams() {
  return (
    <section className="relative w-full bg-brand-dark text-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Lightfall WebGL2 Background */}
      <div className="absolute inset-0 z-0">
        <Lightfall
          colors={["#ffffff", "#e5a93c", "#a78bfa"]}
          backgroundColor="#94a3b8"
          speed={0.3}
          streakCount={3}
          streakWidth={0.8}
          twinkle={0.3}
          backgroundGlow={0.12}
          headGlow={0.6}
          bloom={0.35}
          mouseInteraction
          holdToWarp
          intro
        />
      </div>

      {/* Subtle radial scrim for crisp text legibility */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,rgba(6,6,11,0.55)_0%,rgba(6,6,11,0.3)_60%,rgba(6,6,11,0.65)_100%)]" />

      <div className="pointer-events-none relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
          What defines your Legacy?{" "}
          <span className="block sm:inline bg-clip-text text-transparent bg-gradient-to-r from-brand-gold via-purple-400 to-pink-400">
            Ideas you execute.
          </span>
        </h2>

        <p className="mt-4 text-base sm:text-xl font-bold text-white/90 tracking-tight">
          Empowering Every Industry
        </p>

        <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-slate-300 leading-relaxed">
          We combine strategic thinking, creative intelligence, and technical
          excellence to build scalable systems—turning bold visions into lasting
          impact across technology, healthcare, commerce, and education.
        </p>

        <div className="pointer-events-auto mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl mx-auto">
          {partnerBrands.map((brand) => (
            <div
              key={brand}
              className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 py-4 px-5 flex items-center justify-center text-sm sm:text-base font-extrabold tracking-widest text-white shadow-sm hover:bg-white/15 hover:border-brand-gold/50 hover:-translate-y-0.5 transition-all duration-200"
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
