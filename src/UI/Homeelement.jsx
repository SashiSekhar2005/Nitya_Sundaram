import React from 'react';
"use client";
import { Link } from 'react-router';
import { useState } from 'react';
 

import { WobbleCard } from "@/components/ui/wobble-card";
import { CardSpot } from '@/Animation/Spotcard';

function Essence(){
  return (
    <section id="about" className=" bg-white mb-10 md:mb-25">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-5 md:gap-20 items-center">
          <div className="relative">
            <div className="aspect-[4/5] bg-gray-100 overflow-hidden shadow-2xl">
              <img 
                src="/TechIMG/Businesses Trust SDH.jpg" 
                alt="Conscious Design" 
                className="w-full h-full object-cover lg:grayscale hover:grayscale-0 active:grayscale-0 transition-all duration-1000"
              />
            </div>
            
          </div>
          
          <div>
            <span className="text-xs md:text-xl uppercase tracking-widest text-gray-400 mb-2 md:mb-6 block">Our Essence</span>
            <h2 className="text-2xl md:text-5xl font-serif mb-2 md:mb-8 leading-tight">
              Rooted in Simplicity. <br />
              Driven by Innovation.
            </h2>
            <div className="space-y-6 text-gray-700  leading-relaxed text-sm md:text-lg">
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
            
            <div className="grid grid-cols-2 gap-5 md:gap-8 mt-6 md:mt-12 ">
              {[
                { label: 'Clarity', desc: 'Over clutter' },
                { label: 'Function', desc: 'Before decoration' },
                { label: 'Value', desc: 'Over short-term trends' },
                { label: 'Human', desc: 'At the center' },
              ].map((item) => (
                <div key={item.label} className='border-l-2 border-amber-700 p-2'>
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
};


function Scrollitem(){

  

  const data=[{
    category:"WEBSITE DEVELOPMENT",
    content:"Unique, simple, fast, and SEO friendly digital homes.",
    link:"/contact",
    src: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=3556&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    
  },
  {
    category:"APP DEVELOPMENT",
    content:"High-performance mobile solutions for every platform.",
    link:"/contact",
    src: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=3556&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    
  },
  {
    category:"CUSTOM SOFTWARE",
    content:"Tailor-made software built for your specific workflow..",
    link:"/contact",
    
  },
  {
    category:"AI & ML",
    content:"Intelligence that works silently in the background.",
    link:"/contact",
    
  },
  {
    category:"DIGITAL MARKETING",
    content:"Growth without the noise, focused on positioning.",
    link:"/contact",
    
  },
  {
    category:"CLOUD INFRASTRUCTURE",
    content:"Hiring for a Staff Software Engineer",
    link:"/contact",
    
  },
]
  return(
    <>
    <div className="w-full h-full  ">
      <h2
        className="max-w-7xl px-4 mx-auto text-center border-b-4 text-lg md:text-5xl font-bold text-neutral-800 dark:text-neutral-200 font-sans">
        OUR EXPERTISE
      </h2>
      <h2
        className="max-w-7xl px-4 mx-auto text-center text-xl md:text-5xl font-bold text-neutral-800 dark:text-neutral-200 font-sans">
        Complete Digital Solution
      </h2>
      <h2
        className="max-w-7xl px-4 mx-auto text-center text-sm md:text-5xl font-bold text-neutral-800 dark:text-neutral-200 font-sans">
        One conscious partner for every stage of your digital evolution.
      </h2>
      
    </div>
    <div className='flex md:ms-15 gap-4 overflow-x-auto pb-4 scroll-smooth scrollbar-hide'>
      {data.map((item,idx)=>(
        <Link 
          to="/contact"
          key={idx}
          className="relative z-10 flex-shrink-0 h-80 w-56 md:h-140 md:w-90 flex flex-col justify-between overflow-hidden rounded-3xl bg-gray-100 dark:bg-neutral-900 ">
         
          <div
            className="pointer-events-none absolute inset-x-0 top-0 z-30 h-full bg-gradient-to-b from-black/50 via-transparent to-transparent" />
          <div className="relative z-40 p-8 flex flex-col h-full justify-between">
            <p className="text-left font-sans text-sm font-medium text-white md:text-base">
              {item.category}
            </p>
            <p className="mt-2 max-w-xs text-bottom font-sans text-xs font-semibold [text-wrap:balance] text-white md:text-xl">
              {item.content}
            </p>
          </div>
          <img
                    src={item.src}
                    alt={item.category}
                    
                    className="absolute inset-0 z-10 object-cover h-full" />
      </Link>
      ))}
    </div>
    
    </>
  )
};



function Spotgroup(){
  return(
    <CardSpot />
  )

};







export {Essence , Scrollitem}  ;
