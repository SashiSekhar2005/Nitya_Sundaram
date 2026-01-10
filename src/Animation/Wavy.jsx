"use client";
import React from "react";
import { ArrowRight } from "lucide-react";
import { WavyBackground } from "@/components/ui/wavy-background";
import TextSequence from "@/UI/Homeanimation";
import { Link } from "react-router";

 function WavyBackgroundDemo() {
  return (
    <div className="">
        <WavyBackground className=" mx-auto flex flex-col justify-center items-center py-32 px-6 gap-6">
          <TextSequence />
     
      
      <button className="text-white  p-20 "></button>
      <div className="flex gap-4">
        <Link className="bg-white border p-2 font-bold flex justify-center hover:bg-amber-300">START YOUR DIGITAL JOURNEY<ArrowRight  className="inline ms-2"/></Link>
        <Link to="/about" className="text-white border p-2 font-bold flex justify-center hover:bg-amber-300">OUR PHILOSOPHY</Link>
      </div>
    </WavyBackground>
    </div>
  );
}
export default WavyBackgroundDemo;