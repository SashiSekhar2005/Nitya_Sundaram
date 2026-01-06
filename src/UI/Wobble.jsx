
"use client";
 
import React from "react";
import { WobbleCard } from "../components/ui/wobble-card";

//wooble card
export default function Newcard() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 max-w-7xl mx-auto w-full bg-black ">
      <WobbleCard
        containerClassName="col-span-1 lg:col-span-2 h-full bg-green-800 min-h-[500px] lg:min-h-[300px]"
        className=""
      >
        <div className="">
          <h2 className="text-left text-balance border-s-4 p-2 text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
            WHO WE ARE ?
          </h2>
          <p className="mt-4    text-neutral-200">
           
We are a technology-driven digital agency focused on building scalable, secure, and performance-oriented solutions. At NITYA SUNDARAM PRODUCTION, we combine strategy, design, and engineering to help businesses grow and innovate confidently.
          </p>
           <p className="mt-4    text-neutral-200">
           
We are a technology-driven digital agency focused on building scalable, secure, and performance-oriented solutions. At NITYA SUNDARAM PRODUCTION, we combine strategy, design, and engineering to help businesses grow and innovate confidently.
          </p>
        </div>
        <img
          src="public/TechIMG/2022 concept business people show the future of big data technology metaverse through networking _ Premium Photo.jpg"
          width={500}
          height={500}
          alt="linear demo image"
          className="absolute -right-4 lg:-right-[20%] grayscale filter -bottom-10 object-contain rounded-2xl"
        />
      </WobbleCard>
      <WobbleCard containerClassName="col-span-1 min-h-[300px]">
        <h2 className="max-w-80  text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
          No shirt, no shoes, no weapons.
        </h2>
        <p className="mt-4 max-w-[26rem] text-left  text-base/6 text-neutral-200">
          If someone yells “stop!”, goes limp, or taps out, the fight is over.
        </p>
      </WobbleCard>
      <WobbleCard containerClassName="col-span-1 lg:col-span-3 bg-pink-900 min-h-[500px] lg:min-h-[600px] xl:min-h-[300px]">
        <div className="max-w-sm">
          <h2 className="max-w-sm md:max-w-lg  text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
            Signup for blazing-fast cutting-edge state of the art Gippity AI
            wrapper today!
          </h2>
          <p className="mt-4 max-w-[26rem] text-left  text-base/6 text-neutral-200">
            With over 100,000 mothly active bot users, Gippity AI is the most
            popular AI platform for developers.
          </p>
        </div>
        <img
          src="/linear.webp"
          width={500}
          height={500}
          alt="linear demo image"
          className="absolute -right-10 md:-right-[40%] lg:-right-[20%] -bottom-10 object-contain rounded-2xl"
        />
      </WobbleCard>
    </div>
  );
}


