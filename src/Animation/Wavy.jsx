"use client";
import React from "react";
import { ArrowRight } from "lucide-react";
import { WavyBackground } from "@/components/ui/wavy-background";
import TextSequence from "@/UI/Homeanimation";

 function WavyBackgroundDemo() {
  return (
    <div className="">
        <WavyBackground className=" mx-auto flex flex-col justify-center items-center py-32 px-6 gap-6">
          <TextSequence />
     
      
      <button className="text-white  p-20 "></button>
      <div className="flex gap-4">
        <button className="bg-white border p-2 font-bold flex justify-center hover:bg-amber-300">START YOUR DIGITAL JOURNEY<ArrowRight  className="inline ms-2"/></button>
        <button className="text-white border p-2 font-bold flex justify-center hover:bg-amber-300">OUR PHILOSOPHY</button>
      </div>
    </WavyBackground>
    </div>
  );
}
export default WavyBackgroundDemo;