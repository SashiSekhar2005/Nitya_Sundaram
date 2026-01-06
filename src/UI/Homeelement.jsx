import React from 'react';
"use client";
 

import { WobbleCard } from "@/components/ui/wobble-card";

const Essence = () => {
  return (
    <section id="about" className=" bg-white mb-40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="aspect-[4/5] bg-gray-100 overflow-hidden shadow-2xl">
              <img 
                src="public/TechIMG/Businesses Trust SDH.jpg" 
                alt="Conscious Design" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-[#fdfcfb] p-8 hidden md:block border border-gray-100">
              <p className="text-sm font-serif italic text-gray-400">"Eternal Beauty in Digital Creation"</p>
            </div>
          </div>
          
          <div>
            <span className="text-xs uppercase tracking-widest text-gray-400 mb-6 block">Our Essence</span>
            <h2 className="text-4xl md:text-5xl font-serif mb-10 leading-tight">
              Rooted in Simplicity. <br />
              Driven by Innovation.
            </h2>
            <div className="space-y-6 text-gray-500 font-light leading-relaxed text-lg">
              <p>
                Nityasundaram Production is a modern tech agency built on one belief: 
                <span className="text-gray-900 font-normal"> Technology should serve clarity, not complexity.</span>
              </p>
              <p>
                In a world full of loud designs and rushed solutions, we take a conscious approach — 
                creating digital products that are thoughtfully designed, technically strong, 
                and future-ready.
              </p>
              <blockquote className="border-l-2 border-gray-900 pl-6 py-2 italic text-gray-900">
                "When technology is built with clarity, it becomes powerful. When it is built with intention, it becomes eternal."
              </blockquote>
            </div>
            
            <div className="grid grid-cols-2 gap-8 mt-12">
              {[
                { label: 'Clarity', desc: 'Over clutter' },
                { label: 'Function', desc: 'Before decoration' },
                { label: 'Value', desc: 'Over short-term trends' },
                { label: 'Human', desc: 'At the center' },
              ].map((item) => (
                <div key={item.label}>
                  <h4 className="text-gray-900 font-semibold text-sm uppercase tracking-wider mb-1">{item.label}</h4>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};



//wooble card
function WobbleCardDemo() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 max-w-7xl mx-auto w-full">
      <WobbleCard
        containerClassName="col-span-1 lg:col-span-2 h-full bg-pink-800 min-h-[500px] lg:min-h-[300px]"
        className=""
      >
        <div className="max-w-xs">
          <h2 className="text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
            Gippity AI powers the entire universe
          </h2>
          <p className="mt-4 text-left  text-base/6 text-neutral-200">
            With over 100,000 mothly active bot users, Gippity AI is the most
            popular AI platform for developers.
          </p>
        </div>
        <img
          src="/linear.webp"
          width={500}
          height={500}
          alt="linear demo image"
          className="absolute -right-4 lg:-right-[40%] grayscale filter -bottom-10 object-contain rounded-2xl"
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
      <WobbleCard containerClassName="col-span-1 lg:col-span-3 bg-blue-900 min-h-[500px] lg:min-h-[600px] xl:min-h-[300px]">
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







export default Essence ;
