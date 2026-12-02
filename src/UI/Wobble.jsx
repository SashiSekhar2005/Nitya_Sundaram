"use client";

import React from "react";
import { WobbleCard } from "../components/ui/wobble-card";

export default function Newcard() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 bg-black">
      <WobbleCard
        containerClassName="col-span-1 lg:col-span-2 h-full bg-emerald-900 min-h-[320px]"
        className="flex flex-col justify-between"
      >
        <div className="max-w-lg relative z-10">
          <h2 className="text-left text-balance border-s-4 border-white/80 pl-3 text-lg md:text-2xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
            WHO WE ARE
          </h2>
          <p className="mt-4 text-sm sm:text-base text-neutral-200 leading-relaxed">
            We are a technology-driven creative studio focused on building scalable, secure, and performance-oriented digital solutions. At Nitya Sundaram Productions, we combine strategy, design, and engineering to help businesses innovate with confidence.
          </p>
        </div>
        <img
          src="/TechIMG/Businesses Trust SDH_result1.webp"
          width={380}
          height={260}
          alt="Nitya Sundaram Productions business partnership"
          className="mt-6 lg:mt-0 lg:absolute lg:-right-8 lg:-bottom-8 w-full max-w-[260px] sm:max-w-[320px] self-end object-cover rounded-2xl shadow-lg"
        />
      </WobbleCard>

      <WobbleCard containerClassName="col-span-1 bg-slate-900 min-h-[260px]">
        <h2 className="max-w-80 text-left text-balance text-lg md:text-2xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
          Clarity, Craft &amp; Execution
        </h2>
        <p className="mt-4 max-w-[26rem] text-left text-sm sm:text-base text-neutral-300 leading-relaxed">
          Every product is built with clear architecture, thoughtful design, and measurable long-term value.
        </p>
      </WobbleCard>

      <WobbleCard containerClassName="col-span-1 lg:col-span-3 bg-purple-950 min-h-[320px]">
        <div className="max-w-md relative z-10">
          <h2 className="text-left text-balance text-lg md:text-2xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
            Full-Stack Engineering &amp; AI Solutions
          </h2>
          <p className="mt-4 text-left text-sm sm:text-base text-neutral-200 leading-relaxed">
            From custom web platforms and mobile apps to intelligent automation and cloud infrastructure—we deliver end-to-end digital systems built to scale.
          </p>
        </div>
        <img
          src="/TechIMG/Dashbord_result1.webp"
          width={440}
          height={300}
          alt="Nitya Sundaram Productions dashboard solution"
          className="mt-6 lg:mt-0 lg:absolute lg:-right-10 lg:-bottom-10 w-full max-w-[300px] sm:max-w-[380px] self-end object-cover rounded-2xl shadow-lg"
        />
      </WobbleCard>
    </div>
  );
}
