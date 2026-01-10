import React from "react";
import { BackgroundLines } from "@/components/ui/background-lines";

export function Linebackground() {
  return (
    <BackgroundLines className="flex items-center justify-center  w-full flex-col px-4">
      <h2
        className="bg-clip-text text-transparent text-center bg-gradient-to-b  from-neutral-600 to-white text-2xl md:text-4xl lg:text-7xl font-sans py-2 md:py-10 relative z-20 font-bold tracking-tight">
        Empowering Industries <br /> Through Technology
        </h2>
      <p
        className="max-w-xl mx-auto text-sm md:text-lg text-neutral-700 dark:text-neutral-400 text-center">
       At Nitya Sundaram Production, we don't just build software; we engineer industry-defining solutions. Our team brings cross-industry expertise to understand the unique challenges of your specific sector. By crafting custom technology that drives measurable growth, we have built a proven track record across multiple verticals, from local startups to global conglomerates.
      </p>
    </BackgroundLines>
  );
}
