import React from "react";
import { BackgroundBeamsWithCollision } from "@/components/ui/background-beams-with-collision";
import { Quote } from "lucide-react";

export function BackgroundBeams() {
  return (
    <>
    <BackgroundBeamsWithCollision>
      <div>
        <h2
        className="text-[18px] relative z-20 md:text-4xl lg:text-7xl font-bold text-center text-white dark:text-white font-sans tracking-tight">
        What defines your Legacy?{" "}
        <div
          className="relative  mx-auto inline-block w-max [filter:drop-shadow(0px_1px_3px_rgba(27,_37,_80,_0.14))]">
          
          <div
            className="  bg-clip-text text-transparent bg-no-repeat bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500 py-4">
            <span className="">Ideas you execute.</span>
          </div>
        </div>
      </h2>
      <section className="py-20   text-white relative ">
          <div className="absolute inset-0 opacity-10">
            <div className="h-full w-full bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:40px_40px]"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
            <h2 className="text-2xl md:text-5xl font-bold mb-8 italic max-w-4xl mx-auto leading-tight">
              Empowering Every Industry
            </h2>
            <p className="text-white text-sm font-semibold  md:text-xl max-w-6xl mx-auto">
              We believe every industry holds the potential for transformation. By combining strategic thinking, creative intelligence, and technical excellence, we craft systems that solve real-world challenges and unlock growth. Whether it's technology, education, healthcare, sustainability, commerce, or creative industries—we adapt our expertise to fit the unique needs of each domain.
            </p><br></br>
            <p className="text-white text-sm md:text-xl font-semibold max-w-6xl mx-auto">
              Our strength lies in execution. We don’t just imagine the future—we build it. With clarity, precision, and conscious innovation, we help businesses bring their vision to life and create lasting impact in their respective industries.
            </p>
            <ul className="flex gap-2 md:flex-row flex-col md:max-w-7xl justify-evenly md:mt-10 ">
              <li className="bg-white text-black py-5 px-20 mt-1 font-bold md:text-2xl">TECHPRO</li>
              <li className="bg-white text-black py-5 px-20 mt-1 font-bold md:text-2xl">GLOBALX</li>
              <li className="bg-white text-black py-5 px-20 mt-1 font-bold md:text-2xl">STARK</li>
              <li className="bg-white text-black py-5 px-20 mt-1 font-bold md:text-2xl">NEXUS</li>
              </ul>
          </div>
        </section>
      </div>
    </BackgroundBeamsWithCollision>
    
              </>
  );
}
