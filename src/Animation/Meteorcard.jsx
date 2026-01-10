import React from "react";
import { Meteors } from "@/components/ui/meteors";
import { Description } from "@radix-ui/react-dialog";

export function Meteorcard() {

    const data=[
        {
            title:"AI & ML",
            description:"I don't know what to write so I'll just paste something cool here. One more sentence because lorem ipsum is just unacceptable. Won't ChatGPT the shit out of this.",
            link:"/about",
    },
    {
            title:"AI & ML",
            description:"I don't know what to write so I'll just paste something cool here. One more sentence because lorem ipsum is just unacceptable. Won't ChatGPT the shit out of this.",
            link:"/about",
    },
    {
            title:"AI & ML",
            description:"I don't know what to write so I'll just paste something cool here. One more sentence because lorem ipsum is just unacceptable. Won't ChatGPT the shit out of this.",
            link:"/about",
    },
    {
            title:"AI & ML",
            description:"I don't know what to write so I'll just paste something cool here. One more sentence because lorem ipsum is just unacceptable. Won't ChatGPT the shit out of this.",
            link:"/about",
    },
     {
            title:"AI & ML",
            description:"I don't know what to write so I'll just paste something cool here. One more sentence because lorem ipsum is just unacceptable. Won't ChatGPT the shit out of this.",
            link:"/about",
    },
    {
            title:"AI & ML",
            description:"I don't know what to write so I'll just paste something cool here. One more sentence because lorem ipsum is just unacceptable. Won't ChatGPT the shit out of this.",
            link:"/about",
    },
    {
            title:"AI & ML",
            description:"I don't know what to write so I'll just paste something cool here. One more sentence because lorem ipsum is just unacceptable. Won't ChatGPT the shit out of this.",
            link:"/about",
    },
    {
            title:"AI & ML",
            description:"I don't know what to write so I'll just paste something cool here. One more sentence because lorem ipsum is just unacceptable. Won't ChatGPT the shit out of this.",
            link:"/about",
    },
]
  return (
    <>
    <h1>Our Services</h1>
    <div className="flex gap-10 px-10 flex-wrap mt-10 justify-center">
      
        {data.map((item,idx)=>(
            <div className="relative w-full max-w-2xl">
        <div
          className="absolute inset-0 h-full w-full scale-[0.80] transform rounded-full bg-red-500 bg-gradient-to-r " />
        <div
          className="relative flex h-full flex-col items-start justify-end overflow-hidden rounded-2xl border border-gray-800 bg-gray-900 px-4 py-8 shadow-xl">
          <div
            className="mb-4 flex h-5 w-5 items-center justify-center rounded-full border border-gray-500">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="h-2 w-2 text-gray-300">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 4.5l15 15m0 0V8.25m0 11.25H8.25" />
            </svg>
          </div>

          <h1 className="relative z-50 mb-4 text-xl font-bold text-white">
            {item.title}
          </h1>

          <p className="relative z-50 mb-4 text-base font-normal text-slate-500">
            {item.description}
          </p>

          <button className="rounded-lg border border-gray-500 px-4 py-1 text-gray-300">
            Explore
          </button>

          {/* Meaty part - Meteor effect */}
          <Meteors number={40} />
        </div>
      </div>
    
        ))}
     
    </div>
    </>
    
  );
}
