import React from 'react';
"use client";
import { Link } from 'react-router';
import { ArrowUpRight, Cloud, Code2, Cpu, Globe, Megaphone, Smartphone } from 'lucide-react';
 

import { WobbleCard } from "@/components/ui/wobble-card";
import { CardSpot } from '@/Animation/Spotcard';

function Essence(){
  return (
    <section id="about" className="relative bg-brand-surface py-16 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl bg-brand-earth-soft overflow-hidden shadow-2xl border border-white/80">
              <img 
                src="/TechIMG/Businesses Trust SDH_result1.webp" 
                alt="Conscious Design" 
                className="w-full h-full object-cover lg:grayscale hover:grayscale-0 active:grayscale-0 transition-all duration-1000"
              />
            </div>
          </div>
          
          <div>
            <span className="text-xs md:text-sm font-semibold uppercase tracking-widest text-brand-earth mb-3 block">Our Essence</span>
            <h2 className="text-2xl md:text-5xl font-serif text-brand-teal mb-4 md:mb-8 leading-tight">
              Inspired by Nature. <br />
              Built for the Digital Future.
            </h2>
            <div className="space-y-5 text-slate-600 leading-relaxed text-sm md:text-lg">
              <p>
                Nitya Sundaram Productions is a modern tech agency built on one belief — 
                <span className="text-brand-teal font-medium"> technology should serve clarity, not complexity.</span>
              </p>
              <p>
                Nitya Sundaram means Eternal Beauty — inspired by the five sacred elements of Earth: soil, water, air, fire, and sky. These elements represent balance, creation, flow, transformation, connection, and vision.
              </p>
              <p>
                In a world full of loud designs and rushed solutions, we take a conscious approach — 
                creating digital products that are thoughtfully designed, technically strong, 
                and future-ready.
              </p>
              <blockquote className="border-l-2 border-brand-earth pl-5 py-1.5 italic text-slate-800 bg-white/70 backdrop-blur-sm rounded-r-xl">
                "When technology is built with clarity, it becomes powerful. When it is built with intention, it becomes eternal."
              </blockquote>
            </div>
            
            <div className="grid grid-cols-2 gap-4 md:gap-6 mt-8 md:mt-10">
              {[
                { label: 'Clarity', desc: 'Over clutter' },
                { label: 'Function', desc: 'Before decoration' },
                { label: 'Value', desc: 'Over short-term trends' },
                { label: 'Human', desc: 'At the center' },
              ].map((item) => (
                <div key={item.label} className="rounded-xl bg-white/80 backdrop-blur-md border border-brand-earth/15 border-l-4 border-l-brand-earth p-3.5 shadow-xs">
                  <h4 className="text-brand-teal font-semibold text-xs sm:text-sm uppercase tracking-wider mb-0.5">{item.label}</h4>
                  <p className="text-slate-500 text-xs sm:text-sm">{item.desc}</p>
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
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 max-w-7xl mx-auto w-full px-4 sm:px-6">
      <WobbleCard
        containerClassName="col-span-1 lg:col-span-2 h-full bg-purple-950 min-h-[320px]"
        className="flex flex-col justify-between"
      >
        <div className="max-w-sm relative z-10">
          <h2 className="text-left text-balance text-lg md:text-2xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
            Execution Excellence in Every Build
          </h2>
          <p className="mt-4 text-left text-sm sm:text-base/6 text-neutral-200">
            We transform complex ideas into scalable web, mobile, and AI-powered digital products.
          </p>
        </div>
        <img
          src="/TechIMG/Businesses Trust SDH_result1.webp"
          width={380}
          height={260}
          alt="Nitya Sundaram Productions client trust"
          className="mt-6 lg:mt-0 lg:absolute lg:-right-8 lg:-bottom-8 w-full max-w-[260px] sm:max-w-[320px] self-end object-cover rounded-2xl shadow-lg"
        />
      </WobbleCard>

      <WobbleCard containerClassName="col-span-1 bg-slate-900 min-h-[260px]">
        <h2 className="max-w-80 text-left text-balance text-lg md:text-2xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
          Purpose-Driven Design &amp; Strategy
        </h2>
        <p className="mt-4 max-w-[26rem] text-left text-sm sm:text-base/6 text-neutral-300">
          Clean user experiences, reliable engineering, and long-term partnership from discovery to launch.
        </p>
      </WobbleCard>

      <WobbleCard containerClassName="col-span-1 lg:col-span-3 bg-blue-950 min-h-[320px]">
        <div className="max-w-md relative z-10">
          <h2 className="text-left text-balance text-lg md:text-2xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
            Custom Dashboards, Platforms &amp; Cloud Systems
          </h2>
          <p className="mt-4 max-w-[26rem] text-left text-sm sm:text-base/6 text-neutral-200">
            Built for speed, security, and measurable business growth across every industry.
          </p>
        </div>
        <img
          src="/TechIMG/Dashbord_result1.webp"
          width={440}
          height={300}
          alt="Nitya Sundaram Productions dashboard"
          className="mt-6 lg:mt-0 lg:absolute lg:-right-10 lg:-bottom-10 w-full max-w-[300px] sm:max-w-[380px] self-end object-cover rounded-2xl shadow-lg"
        />
      </WobbleCard>
    </div>
  );
};


function Scrollitem(){
  const data = [
    {
      category: "Website Development",
      content: "Fast, SEO-ready, and conversion-focused digital homes.",
      link: "/services/websitedevelopment",
      src: "/TechIMG/Businesses Trust SDH_result1.webp",
      icon: Globe,
    },
    {
      category: "App Development",
      content: "Smooth iOS and Android apps built for daily speed.",
      link: "/services/appdevelopment",
      src: "/TechIMG/culture-workshop.jpg",
      icon: Smartphone,
    },
    {
      category: "Custom Software",
      content: "Tailor-made portals and APIs built for your workflow.",
      link: "/services/softwaredevelpoment",
      src: "/TechIMG/culture-coding.jpg",
      icon: Code2,
    },
    {
      category: "AI & ML",
      content: "Intelligent automation that works silently in the background.",
      link: "/services/ai&ml",
      src: "/TechIMG/Dashbord_result1.webp",
      icon: Cpu,
    },
    {
      category: "Digital Marketing",
      content: "Technical SEO and campaigns focused on measurable growth.",
      link: "/services/digitalmarketing",
      src: "/TechIMG/culture-standup.jpg",
      icon: Megaphone,
    },
    {
      category: "Cloud & DevOps",
      content: "Reliable cloud infrastructure built for zero-downtime scale.",
      link: "/services/cloud&webhosting",
      src: "/TechIMG/culture-celebration.jpg",
      icon: Cloud,
    },
  ];

  return (
    <section className="relative bg-brand-surface py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-brand-earth/15 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-brand-gold/15 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-brand-teal/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <span className="inline-flex items-center rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-earth mb-3">
            Our Expertise
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-teal">
            Complete Digital Solutions
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            One conscious partner for every stage of your digital evolution.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                to={item.link}
                key={item.category}
                className="group relative flex flex-col justify-between min-h-[250px] sm:min-h-[270px] rounded-3xl overflow-hidden border border-white/90 ring-1 ring-brand-earth/15 shadow-[0_8px_28px_rgba(15,76,92,0.07)] hover:-translate-y-1 hover:ring-brand-gold/70 transition-all duration-300"
              >
                <img
                  src={item.src}
                  alt={item.category}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/25 group-hover:from-slate-950/95 transition-colors" />

                <div className="relative z-10 p-5 flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-md border border-white/25 text-white group-hover:bg-brand-gold group-hover:text-slate-950 group-hover:border-transparent transition-colors">
                    <Icon className="w-5 h-5" />
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-white/75 group-hover:text-brand-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                <div className="relative z-10 p-5 text-white">
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight group-hover:text-brand-gold transition-colors">
                    {item.category}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-200 leading-relaxed line-clamp-2 sm:opacity-90 sm:group-hover:opacity-100">
                    {item.content}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};



function Spotgroup(){
  return(
    <CardSpot />
  )

};







export {Essence , Scrollitem}  ;
