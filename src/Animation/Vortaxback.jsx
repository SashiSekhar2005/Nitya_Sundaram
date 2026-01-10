import React from "react";
import { Vortex } from "@/components/ui/vortex";

export function VortexDemo() {
  return (
    <div
      className="w-full mx-auto  h-screen overflow-hidden">
      <Vortex
        backgroundColor="black"
        className="flex items-center flex-col justify-center px-2 md:px-10 py-4 w-full h-full">
        <h2 className="text-white text-2xl md:text-7xl font-bold text-center">
          HOW WE BUILD YOUR VISION
        </h2>
        <p className="text-white text-sm md:text-2xl max-w-5xl mt-6 text-center">
          Nitya Sundaram Production follows a meticulous, transparent, and scalable workflow. We bridge the gap between abstract ideas and robust technical execution through a collaborative ecosystem where clients, designers, and engineers work in harmony. Our focus remains firmly on high-quality outcomes, strict adherence to timelines, and sustainable long-term growth.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-6">
          <button
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 transition duration-200 rounded-lg text-white shadow-[0px_2px_0px_0px_#FFFFFF40_inset]">
            Order now
          </button>
          <button className="px-4 py-2  text-white ">Watch trailer</button>
        </div>
      </Vortex>
    </div>
  );
}
