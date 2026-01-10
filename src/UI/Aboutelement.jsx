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
          <h3 className="text-2xl font-bold mb-3">The Genesis</h3>
          <p className="text-lg text-zinc-600 leading-relaxed">
            What started as a personal quest by Nitya Sundaram to unify high-end design with functional code has grown into a production powerhouse. The idea was simple: bridge the gap between "looks good" and "works well."
          </p>
        </div>
        <div className="relative pl-10 border-l-2 border-zinc-300 pb-12">
          <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-zinc-900"></div>
          <h3 className="text-2xl font-bold mb-3">Experimentation & Growth</h3>
          <p className="text-lg text-zinc-600 leading-relaxed">
            Through hundreds of iterations, experimental projects, and real-world deployments, we honed our discipline. We learned that technology is only as good as the problem it solves, and creativity is only as powerful as the message it carries.
          </p>
        </div>
        <div className="relative pl-10 border-l-2 border-zinc-300">
          <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-zinc-900"></div>
          <h3 className="text-2xl font-bold mb-3">Leading the Future</h3>
          <p className="text-lg text-zinc-600 leading-relaxed">
            Today, Nitya Sundaram Production is a beacon for those who value authenticity. We remain founder-driven, ensuring that every project receives the personal oversight and visionary direction that established our name.
          </p>
        </div>
      </div>
    </div>
  </section>
    )
};


function Vision(){
    return (
        <section className="py-24 px-4 text-center bg-white">
    <div className="max-w-3xl mx-auto">
      <h2 className="text-4xl font-bold mb-8">Our Vision</h2>
      <p className="text-2xl text-zinc-500 leading-relaxed font-light">
        "To be the definitive standard for creative production in the digital age—building a future where technology empowers every human expression and where quality is never sacrificed for speed."
      </p>
      <div className="mt-12 h-1 w-24 bg-zinc-900 mx-auto"></div>
    </div>
  </section>
    )

};


function Values(){

     const values = [
    { id: 'v1', title: 'Uncompromising Creativity', description: 'We push boundaries, challenging the status quo to find unique visual and technical solutions.', icon: <Lightbulb className="w-6 h-6" /> },
    { id: 'v2', title: 'Radical Integrity', description: 'Honesty is our baseline. We build trust through transparency in our process and results.', icon: <ShieldCheck className="w-6 h-6" /> },
    { id: 'v3', title: 'Agile Innovation', description: 'The digital landscape shifts daily. We adapt, learn, and implement emerging tech responsibly.', icon: <Rocket className="w-6 h-6" /> },
    { id: 'v4', title: 'Synergetic Collaboration', description: 'Great things happen when diverse minds meet. We value your input as much as our expertise.', icon: <Users className="w-6 h-6" /> },
    { id: 'v5', title: 'Operational Excellence', description: 'From the first pixel to the final deployment, we obsess over the details that matter.', icon: <Layers className="w-6 h-6" /> },
  ];
    return(
        <section className="py-24 px-4 bg-zinc-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-center">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v) => (
            <div key={v.id} className="p-8 bg-white rounded-2xl border border-zinc-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-zinc-900 text-white rounded-xl flex items-center justify-center mb-6">
                {v.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{v.title}</h3>
              <p className="text-zinc-600 leading-relaxed">{v.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    )
};

function Diff(){

    const diffs = [
    { title: 'Founder-Led Vision', description: 'Direct access to Nitya’s 15+ years of strategic design and technical architecture experience.' },
    { title: 'End-to-End Thinking', description: 'We don’t just build features; we build systems that consider the entire user journey and business lifecycle.' },
    { title: 'Design + Tech Alignment', description: 'No silos. Our designers understand code, and our engineers value aesthetics.' },
    { title: 'Quality over Shortcuts', description: 'We choose the right way, not the easy way. Our code is clean, and our designs are timeless.' },
  ];
    return (
         <section className="py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold mb-6">What Makes Us Different</h2>
            <p className="text-lg text-zinc-600 leading-relaxed mb-8">
              The market is saturated with "quick fixes." We differentiate ourselves by providing deep expertise and a refusal to settle for mediocrity. Our production process is built on the pillars of sustainability and precision.
            </p>
            <div className="aspect-video bg-zinc-900 rounded-3xl flex items-center justify-center">
               <span className="text-zinc-500 font-mono tracking-widest text-sm uppercase">Process Visualization Placeholder</span>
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
                  <p className="text-zinc-600 leading-relaxed">{d.description}</p>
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