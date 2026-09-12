"use client";
import React from "react";
import { ArrowRight } from "lucide-react";
import { WavyBackground } from "@/components/ui/wavy-background";
import TextSequence from "@/UI/Homeanimation";
import { Link } from "react-router";
import { FlipWordsDemo } from "@/Textanimation.jsx/Flipword";

 function WavyBackgroundDemo() {
  return (
    <div className="">
        <WavyBackground className=" mx-auto flex flex-col justify-center items-center  md:px-6 gap-6">
          <FlipWordsDemo />
      <p
        className="max-w-3xl mx-auto text-[16px] font-semibold md:text-lg text-white dark:text-neutral-400 text-center">
       At Nitya Sundaram Production, we turn ideas into reality—across every industry, every sector, and every product category. Our approach is not limited by boundaries . we execute visionary concepts wherever innovation is needed. From startups to established enterprises, from social initiatives to commercial ventures, we design and build solutions that are practical, scalable, and purpose-driven.
      </p>
    </WavyBackground>
    </div>
  );
}
export default WavyBackgroundDemo;