import React from "react";
import { BackgroundBeamsWithCollision } from "@/components/ui/background-beams-with-collision";
import { Quote } from "lucide-react";

export function BackgroundBeams() {
  return (
    <>
    <BackgroundBeamsWithCollision>
      <div>
        <h2
        className="text-2xl relative z-20 md:text-4xl lg:text-7xl font-bold text-center text-white dark:text-white font-sans tracking-tight">
        What&apos;s cooler than Beams?{" "}
        <div
          className="relative mx-auto inline-block w-max [filter:drop-shadow(0px_1px_3px_rgba(27,_37,_80,_0.14))]">
          <div
            className="absolute left-0 top-[1px] bg-clip-text bg-no-repeat text-transparent bg-gradient-to-r py-4 from-purple-500 via-violet-500 to-pink-500 [text-shadow:0_0_rgba(0,0,0,0.1)]">
            <span className="">Exploding beams.</span>
          </div>
          <div
            className="relative bg-clip-text text-transparent bg-no-repeat bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500 py-4">
            <span className="">Exploding beams.</span>
          </div>
        </div>
      </h2>
      <section className="py-20  text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="h-full w-full bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:40px_40px]"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
            <h2 className="text-5xl md:text-5xl font-bold mb-8 italic max-w-4xl mx-auto leading-tight">
              Empowering Every Industry
            </h2>
            <p className="text-slate-400 text-xl max-w-6xl mx-auto">
              We work across diverse industries, bringing deep domain expertise to every partnership. At Nitya Sundaram Production, we understand that every business faces unique challenges that require more than just a "one-size-fits-all" approach.
            </p><br></br>
            <p className="text-slate-400 text-xl max-w-6xl mx-auto">
              Our mission is to deliver tailored digital solutions that focus on scalability, innovation, and high-performance outcomes. From healthcare to logistics, we build the tools that drive tomorrow's industry leaders.
            </p>
            <ul className="flex max-w-7xl justify-evenly ">
              <li className="bg-white text-black py-5 px-20 mt-10 font-bold text-2xl">TECHPRO</li>
              <li className="bg-white text-black py-5 px-20 mt-10 font-bold text-2xl">GLOBALX</li>
              <li className="bg-white text-black py-5 px-20 mt-10 font-bold text-2xl">STARK</li>
              <li className="bg-white text-black py-5 px-20 mt-10 font-bold text-2xl">NEXUS</li>
              </ul>
          </div>
        </section>
      </div>
    </BackgroundBeamsWithCollision>
    
              </>
  );
}
