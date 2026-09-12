"use client";

import { motion } from "motion/react";
import React from "react";
import { AuroraBackground } from "@/components/ui/aurora-background";

export function AuroraBackgroundDemo() {
  return (
    <AuroraBackground>
      <motion.div
        initial={{ opacity: 0.0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="relative flex flex-col gap-4 items-center justify-center px-4">
        <div className="text-3xl md:text-7xl font-bold dark:text-white text-center">
          Your Vision. Our Execution. Real Impact.
        </div>
        <div
          className="font-semibold text-black md:w-6/10 text-center  w-9/10 text-base md:text-2xl dark:text-neutral-200 py-2">
          At Nitya Sundaram Production, we deliver end-to-end technology solutions designed to transform your ideas into reality. Our services span every digital domain—powered by strategic thinking, human creativity, and intelligent automation. We don’t just build products. We build value.
        </div>
         <div
          className="font-semibold text-black md:w-6/10  text-center w-9/10 text-base md:text-2xl dark:text-neutral-200 py-2">
         We invest time, expertise, and advanced AI implementation into every project, ensuring your vision is executed with precision, performance, and purpose. That dedication is what makes our services truly exceptional.
        </div>
        
      </motion.div>
    </AuroraBackground>
  );
}
