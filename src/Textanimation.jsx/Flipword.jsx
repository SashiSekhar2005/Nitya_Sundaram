import React from "react";
import { FlipWords } from "@/components/ui/flip-words";

export function FlipWordsDemo() {
  const words = ["Industries", "Education", "Healthcare", "Agriculture" , "Retail" , "Finance"  , "RealEstate" , ];

  return (
    <div className="md:h-[10rem]  mt-20 md:mt-0 overflow-x-hidden justify-start items-center ">
      <div
        className=" text-2xl md:text-6xl  lg:text-7xl mx-auto font-bold text-white">
        Empowering
        <FlipWords words={words} /> <br />
        Through Our Technology 
      </div>
    </div>
  );
}
