import React from "react";
import { BackgroundLines } from "@/components/ui/background-lines";

export function Linebackground() {
  return (
    <BackgroundLines className="flex items-center justify-center  w-full flex-col px-4 ">
      <h2
        className="bg-clip-text text-transparent text-center bg-gradient-to-b  from-neutral-600 to-white text-2xl md:text-4xl lg:text-7xl font-sans py-2 md:py-10 relative z-20 font-bold tracking-tight">
        Our Journey from Vision to Reality
        </h2>
        <h2
        className="bg-clip-text mt-2 md:mt-0 text-transparent text-center bg-gradient-to-b  from-neutral-600 to-white text-xl md:text-3xl  font-sans py-2 md:py-10 relative z-20 font-bold tracking-tight">
        Crafted with purpose. Delivered with excellence. Built to last.
        </h2>
      <p
        className="max-w-xl mx-auto font-semibold text-sm md:text-lg text-neutral-700 dark:text-neutral-400 text-center">
       Our roadmap is a carefully crafted journey from vision to reality. Every stage is designed with purpose, precision, and clarity—ensuring your ideas are transformed into powerful digital experiences. From our first conversation to long-term growth, we follow a structured process that balances creativity, strategy, and technical excellence.
      </p>
    </BackgroundLines>
  );
}
