"use client";
import React from "react";
import GhostFibers from "@/components/ui/GhostFibers";
import DepthText from "@/components/ui/DepthText";

function WavyBackgroundDemo() {
  return (
    <section className="relative min-h-[75vh] md:min-h-[85vh] w-full bg-brand-dark flex flex-col items-center justify-center overflow-hidden pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 z-0">
        <GhostFibers
          glowColor="#8b5cf6"
          layers={3}
          twist={1.2}
          threads={72}
          fiberStyle="dots"
          depthOfField={0.85}
          hoverEffect="focus"
          intro={true}
          mouseInteraction={true}
        />
      </div>

      {/* Subtle radial scrim for crisp text contrast */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,rgba(6,6,11,0.48)_0%,rgba(6,6,11,0.18)_60%,rgba(6,6,11,0.52)_100%)]" />

      <div className="pointer-events-none relative z-10 max-w-4xl mx-auto flex flex-col justify-center items-center gap-6 text-center">
        <h1 className="pointer-events-auto flex flex-col items-center gap-2 sm:gap-3">
          <DepthText
            text="Empowering Every"
            layers={28}
            depth={2}
            faceColor="#ffffff"
            depthColor="#7c3aed"
            hoverPush={0.5}
            tilt={7.5}
            pointerTracking
            smoothing={0.14}
            perspective={900}
            autoOrbit
            orbitSpeed={0.35}
            fontSize="clamp(2.1rem, 6vw, 4.5rem)"
            fontWeight={900}
            shadow
            intro
          />
          <DepthText
            text="Industry With Tech"
            layers={28}
            depth={2}
            faceColor="#e5a93c"
            depthColor="#7c3aed"
            hoverPush={0.5}
            tilt={7.5}
            pointerTracking
            smoothing={0.14}
            perspective={900}
            autoOrbit
            orbitSpeed={0.35}
            fontSize="clamp(2.1rem, 6vw, 4.5rem)"
            fontWeight={900}
            shadow
            intro
          />
        </h1>

        <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg font-medium text-slate-200 leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
          From startups to established enterprises, we design and build
          practical, scalable, and purpose-driven technology tailored to your
          industry.
        </p>
      </div>
    </section>
  );
}

export default WavyBackgroundDemo;
