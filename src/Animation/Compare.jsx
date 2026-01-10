import React from "react";
import { Compare } from "@/components/ui/compare";

export default function Comparecard() {
    const data=[{
        first:"https://assets.aceternity.com/notes-dark.png",
        second:"https://assets.aceternity.com/linear-dark.png",
    },
    {
        first:"https://assets.aceternity.com/notes-dark.png",
        second:"https://assets.aceternity.com/linear-dark.png",
    },
    {
        first:"https://assets.aceternity.com/notes-dark.png",
        second:"https://assets.aceternity.com/linear-dark.png",
    },
    {
        first:"https://assets.aceternity.com/notes-dark.png",
        second:"https://assets.aceternity.com/linear-dark.png",
    },
    
]
  return (
    <>
    <div className="flex flex-wrap">
        {data.map((item,idx)=>(
        <div
      className="w-2/4 h-[60vh] px-1 md:px-8 flex items-center justify-center [perspective:800px] [transform-style:preserve-3d]">
      <div
        style={{
          transform: "rotateX(10deg) translateZ(80px)",
        }}
        className="p-1 md:p-4 border rounded-3xl dark:bg-neutral-900 bg-neutral-100  border-neutral-200 dark:border-neutral-800 mx-auto w-3/4 h-1/2 md:h-3/4">
        <Compare
          firstImage={item.first}
          secondImage={item.second}
          firstImageClassName="object-cover object-left-top w-full"
          secondImageClassname="object-cover object-left-top w-full"
          className="w-full h-full rounded-[22px] md:rounded-lg"
          slideMode="hover"
          autoplay={true} />
      </div>
    </div>
    ))};
    </div>
    </>
  );
}
