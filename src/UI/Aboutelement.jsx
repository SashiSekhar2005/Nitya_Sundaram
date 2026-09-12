import React from 'react'
import { 
  ArrowRight, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Cpu, 
  Globe, 
  Layers, 
  Lightbulb, 
  MessageSquare, 
  Rocket, 
  ShieldCheck, 
  Users 
} from 'lucide-react';

function Tagline(){
    const items= [
    { id: '1', text: "Visionary Tech, Human Soul" },
    { id: '2', text: "Built to Outlast Trends" },
    { id: '3', text: "Creativity with Intent" },
    { id: '4', text: "Precision in Production" }
  ];


  return (
    <section className="bg-zinc-900 py-15 overflow-hidden whitespace-nowrap">
      <div className="flex animate-scroll-taglines items-center">
        {[...items, ...items].map((item, idx) => (
          <div key={`${item.id}-${idx}`} className="flex items-center mx-8">
            <span className="text-zinc-500 text-2xl font-light mx-4">•</span>
            <span className="text-white text-xl md:text-2xl font-semibold tracking-wide uppercase italic">
              {item.text}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
};




function Story(){
    return(
        <section className="py-24 px-4 bg-zinc-50 border-y border-zinc-200">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-4xl font-bold mb-12 text-center italic">Our Story</h2>
      <div className="space-y-12">
        <div className="relative pl-10 border-l-2 border-zinc-300 pb-12">
          <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-zinc-900"></div>
          <h3 className="text-2xl font-bold mb-3">Where It All Begins</h3>
          <p className="text-sm md:text-lg text-zinc-600 leading-relaxed">
           Nitya Sundaram Production is guided by the refined wisdom of the Panchatatwa—Earth, Water, Fire, Air, and Sky. We believe true progress is measured by contribution, not consumption. Our purpose is to serve humanity and safeguard the planet through conscious, intentional action.
          </p>
           <p className="text-sm md:text-lg text-zinc-600 leading-relaxed">
           Nitya Sundaram—eternal beauty—represents a world shaped by harmony, compassion, and elevated living. In an era defined by speed and pressure, we stand for clarity, balance, and meaningful excellence.
          </p>
        </div>
        <div className="relative pl-10 border-l-2 border-zinc-300 pb-12">
          <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-zinc-900"></div>
          <h3 className="text-2xl font-bold mb-3">The Innovation Lab</h3>
          <p className="text-sm md:text-lg text-zinc-600 leading-relaxed">
           We view spirituality as the foundation of sophisticated innovation. Through curated storytelling, premium digital platforms, and creative media, we spotlight visionaries and institutions shaping social impact, sustainability, and human growth.
          </p>
           <p className="text-sm md:text-lg text-zinc-600 leading-relaxed">
           This phase is our atelier—where ideas are refined, tested, and transformed into elegant expressions of purpose.
          </p>
        </div>
        <div className="relative pl-10 border-l-2 border-zinc-300">
          <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-zinc-900"></div>
          <h3 className="text-2xl font-bold mb-3">The Legacy Framework</h3>
        <p className="text-sm md:text-lg text-zinc-600 leading-relaxed">
          Built on Execution Excellence, we craft high-performance digital ecosystems that unite aesthetics with precision. Our solutions simplify complexity while delivering enduring value for modern enterprises.
          </p>
           <p className="text-sm md:text-lg text-zinc-600 leading-relaxed">
           Each asset is future-ready—designed to evolve, scale, and define legacy.
          </p>
        </div>
      </div>
    </div>
  </section>
    )
};


function Vision(){
    return (
        <section className="py-24 px-4 text-center bg-black text-white">
    <div className="max-w-3xl mx-auto">
      <h2 className="text-4xl font-bold mb-8">Our Vision</h2>
      <p className="text-2xl text-white leading-relaxed font-light">
        "We’ve built a platform where visions grow—from grassroots beginnings to meaningful impact. We support socially driven ideas and elevate them through strategic execution. At Nitya Sundaram Production, we transform visionary concepts into powerful realities."
      </p>
      <div className="mt-12 h-1 w-24 bg-zinc-900 mx-auto"></div>
    </div>
  </section>
    )

};


function Values(){

     const values = [
    { id: 'v1', title: 'Vision-Led Thinking', description: 'We build with purpose, not trends. Every project starts with clarity and long-term vision.', icon: <Lightbulb className="w-6 h-6" /> },
    { id: 'v2', title: 'Conscious Integrity', description: 'Transparency guides our process. Trust is earned through honesty and accountability.', icon: <ShieldCheck className="w-6 h-6" /> },
    { id: 'v3', title: 'Agile Innovation', description: 'We adapt fast, learn continuously, and implement technology with responsibility.', icon: <Rocket className="w-6 h-6" /> },
    { id: 'v4', title: 'Human-Centered Design', description: 'People come first. We create experiences that feel intuitive, meaningful, and inclusive.', icon: <Users className="w-6 h-6" /> },
    { id: 'v5', title: 'Execution Excellence', description: 'From strategy to deployment, we perfect every detail that defines quality.', icon: <Layers className="w-6 h-6" /> },
    { id: 'v6', title: 'Impact-Driven Growth', description: 'We measure success by value created—not just revenue, but social impact.', icon: <Layers className="w-6 h-6" /> },
  ];
    return(
        <section className="py-24 px-1 md:px-4 bg-zinc-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-center">Our Values</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-8">
          {values.map((v) => (
            <div key={v.id} className="p-2 md:p-7 bg-white rounded-2xl border border-zinc-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-zinc-900 text-white mx-auto rounded-xl flex items-center justify-center mb-6">
                {v.icon}
              </div>
              <h3 className="md:text-xl text-center font-bold md:mb-4">{v.title}</h3>
              <p className="text-zinc-600 text-center leading-relaxed text-sm md:text-lg">{v.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    )
};

function Diff(){

    const diffs = [
    { title: 'Conscious Leadership', description: 'Our studio is guided by experience, intention, and purpose. Every decision is rooted in long-term vision and ethical responsibility.' },
    { title: 'Holistic Thinking', description: 'We design ecosystems, not just products. Every solution considers the full journey—people, process, and impact.' },
    { title: 'Harmony of Art & Technology', description: 'Creativity and engineering move as one. Our designers think technically, and our developers think aesthetically—ensuring seamless harmony.' },
    { title: 'Excellence Without Compromise', description: 'We choose craftsmanship over convenience. Every detail matters, every solution is timeless, and every execution reflects our standards.' },
  ];
    return (
         <section className="py-24 px-4 bg-black text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold mb-6">What Makes Us Different</h2>
            <p className="text-lg text-white leading-relaxed mb-8">
              In a world driven by speed and shortcuts, we choose depth, meaning, and mastery. Nitya Sundaram Production stands apart through conscious creation, ethical execution, and timeless design. Our process is built on clarity, sustainability, and precision—shaping work that endures beyond trends.
            </p>
            <div className="aspect-video bg-zinc-900 rounded-3xl flex items-center justify-center">
               <span className="text-zinc-500 font-mono tracking-widest text-xl px-10 uppercase">We don’t follow trends. We create legacies.</span>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-8">
            {diffs.map((d, i) => (
              <div key={i} className="flex gap-6 items-start pb-8 border-b border-zinc-100 last:border-0">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center font-bold text-zinc-900">
                  {i + 1}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{d.title}</h3>
                  <p className="text-white leading-relaxed">{d.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
    )
};

function Howwe(){
    const steps = [
    { number: '01', title: 'Understanding the Idea', description: 'Discovery sessions to extract the core vision and goals.' },
    { number: '02', title: 'Research & Strategy', description: 'Deep market analysis and technical feasibility studies.' },
    { number: '03', title: 'Design & Planning', description: 'Architectural blueprints and visual identity crafting.' },
    { number: '04', title: 'Development & Execution', description: 'High-precision engineering and iterative creative builds.' },
    { number: '05', title: 'Testing & Refinement', description: 'Rigorous QA and final polish to ensure perfection.' },
    { number: '06', title: 'Launch & Support', description: 'Smooth deployment and ongoing visionary partnership.' },
  ];
    return(
        <section className="py-24 px-4 bg-zinc-900 text-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-center italic">How We Work</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="relative group">
              <span className="text-6xl font-black text-white/10 block mb-4 group-hover:text-white/20 transition-colors">
                {step.number}
              </span>
              <h3 className="text-lg font-bold mb-2">{step.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>

    )
};




export  { Tagline  , Story ,Vision  , Values ,Diff};