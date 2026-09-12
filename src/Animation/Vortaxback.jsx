import React from "react";
import { Vortex } from "@/components/ui/vortex";
import TextSequence from "@/UI/Homeanimation";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";

export function VortexDemo() {
  return (
    <div
      className="w-full mx-auto  h-screen overflow-hidden">
      <Vortex
        backgroundColor="black"
        className="flex items-center flex-col justify-center px-2 md:px-10 py-4 w-full h-full ">
          <TextSequence />
        
        <p className="text-white text-sm md:text-2xl max-w-5xl mt-6 text-center">
          Nitya Sundaram Production follows a meticulous, transparent, and scalable workflow. We bridge the gap between abstract ideas and robust technical execution through a collaborative ecosystem where clients, designers, and engineers work in harmony. Our focus remains firmly on high-quality outcomes, strict adherence to timelines, and sustainable long-term growth.
        </p>
        <div className="flex gap-4 mt-10">
          <Link to='/services' className="bg-white border   p-2 font-bold flex justify-center items-center  hover:bg-black hover:text-white  md:text-sm  text-[10px]">START YOUR DIGITAL JOURNEY<ArrowRight  className=" ms-2 hidden md:block "/></Link>
          <InteractiveHoverButton><Link to="/about" className="text-sm">OUR PHILOSOPHY</Link></InteractiveHoverButton>
        
        
      </div>
      </Vortex>
    </div>
  );
}
