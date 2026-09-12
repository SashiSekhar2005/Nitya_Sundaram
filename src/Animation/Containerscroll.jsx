"use client";
import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

export function HeroScroll() {
  return (
    <div className="flex flex-col overflow-hidden">
      <ContainerScroll
        titleComponent={
          <>
            <h1 className=" md:text-4xl font-semibold text-black dark:text-white mb-0 md:mb-5">
              Unleashing the power of technology to transform ideas into <br />
              <span className="text-2xl md:text-4xl md:text-[4rem] font-bold mt-1 leading-none ">
                impactful digital experiences.
              </span>
            </h1>
          </>
        }>
        <img
          src={`/TechIMG/Dashbord_result1.webp`}
          alt="hero"
          height={720}
          width={1400}
          className="mx-auto rounded-2xl object-cover  h-full object-left "
          draggable={false} />
      </ContainerScroll>
    </div>
  );
}
