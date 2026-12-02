import React from 'react'
import { 
  ArrowRight, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Cpu, 
  Droplets,
  Flame,
  Globe, 
  Layers, 
  Lightbulb, 
  Linkedin,
  MessageSquare, 
  Mountain,
  Rocket, 
  ShieldCheck, 
  Sun,
  Users,
  Wind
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




function Story() {
  const milestones = [
    {
      year: "2022",
      title: "The Foundation",
      caption: "Started with a vision for purposeful digital craft.",
      image: "/TechIMG/Realistic Nature Logo_result2.webp",
    },
    {
      year: "2023",
      title: "Client Partnerships",
      caption: "Delivered our first full-stack web & mobile systems.",
      image: "/TechIMG/Businesses Trust SDH_result1.webp",
    },
    {
      year: "2024",
      title: "The Innovation Lab",
      caption: "Expanded into AI automation & enterprise dashboards.",
      image: "/TechIMG/Dashbord_result1.webp",
    },
    {
      year: "2026",
      title: "Scaling Impact",
      caption: "Empowering growing teams across Odisha and beyond.",
      image: "/TechIMG/Businesses Trust SDH.jpg",
    },
  ];

  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-brand-surface border-y border-brand-earth/15 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-earth mb-3.5">
            Our Story
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-teal mb-4">
            Built with Intention
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed">
            Nitya Sundaram—Eternal Beauty—was founded on purposeful, conscious creation. Guided by the five elements, we unite thoughtful design with precision engineering to build digital ecosystems that endure.
          </p>
        </div>

        <div className="relative">
          {/* Desktop timeline connector */}
          <div className="hidden lg:block absolute top-24 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-brand-gold via-brand-earth/40 to-brand-teal z-0" />

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {milestones.map((m) => (
              <div
                key={m.year}
                className="group rounded-2xl bg-white/80 backdrop-blur-xl border border-white/90 ring-1 ring-brand-earth/15 overflow-hidden shadow-[0_8px_28px_rgba(15,76,92,0.06)] hover:-translate-y-1 hover:ring-brand-gold/60 transition-all duration-300"
              >
                <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                  <img
                    src={m.image}
                    alt={m.title}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-brand-gold px-3 py-1 text-xs font-extrabold text-slate-950 shadow-sm">
                    {m.year}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-base sm:text-lg font-bold text-brand-teal">
                    {m.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {m.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FiveElements() {
  const elements = [
    {
      name: "Soil",
      keyword: "Balance",
      line: "Grounded architecture built for stability and long-term scale.",
      icon: Mountain,
      badge: "bg-brand-earth/15 text-brand-earth border-brand-earth/25",
    },
    {
      name: "Water",
      keyword: "Flow",
      line: "Intuitive user journeys that move effortlessly across devices.",
      icon: Droplets,
      badge: "bg-brand-teal/15 text-brand-teal border-brand-teal/25",
    },
    {
      name: "Air",
      keyword: "Clarity",
      line: "Clean interfaces and transparent communication without clutter.",
      icon: Wind,
      badge: "bg-sky-500/15 text-sky-700 border-sky-500/25",
    },
    {
      name: "Fire",
      keyword: "Transformation",
      line: "Bold engineering and AI that turn ideas into momentum.",
      icon: Flame,
      badge: "bg-brand-gold/25 text-amber-800 border-brand-gold/40",
    },
    {
      name: "Sky",
      keyword: "Vision",
      line: "Limitless cloud systems designed to grow with your ambition.",
      icon: Sun,
      badge: "bg-indigo-500/15 text-indigo-700 border-indigo-500/25",
    },
  ];

  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-brand-earth/15 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 right-1/4 h-72 w-72 rounded-full bg-brand-gold/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-brand-teal/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-earth mb-3">
            Panchatatwa
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-teal">
            The Five Elements
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Five natural principles guiding every product we design and build.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
          {elements.map((el) => {
            const Icon = el.icon;
            return (
              <div
                key={el.name}
                className="group flex flex-col justify-between rounded-2xl bg-white/80 backdrop-blur-xl border border-white/90 ring-1 ring-brand-earth/15 p-5 sm:p-6 shadow-[0_8px_28px_rgba(15,76,92,0.05)] hover:ring-brand-gold/60 hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${el.badge}`}>
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-earth bg-brand-earth-soft px-2.5 py-1 rounded-full">
                      {el.keyword}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-brand-teal">{el.name}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {el.line}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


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




function MeetTheTeam() {
  const team = [
    {
      name: "Subham Sundaram",
      role: "Founder & Lead Architect",
      quote: "Great software feels effortless because every edge case was respected.",
      image: "/TechIMG/client-arjun.jpg",
      linkedin: "https://www.linkedin.com",
    },
    {
      name: "Ananya Nayak",
      role: "UI/UX & Brand Director",
      quote: "Clarity is the highest form of visual beauty in digital craft.",
      image: "/TechIMG/client-priya.jpg",
      linkedin: "https://www.linkedin.com",
    },
    {
      name: "Rakesh Mohapatra",
      role: "Full-Stack & AI Lead",
      quote: "We engineer systems built to scale cleanly from day one.",
      image: "/TechIMG/client-rohan.jpg",
      linkedin: "https://www.linkedin.com",
    },
  ];

  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-brand-surface border-t border-brand-earth/15 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 left-1/3 h-72 w-72 rounded-full bg-brand-gold/15 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-brand-teal/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-earth mb-3">
            Leadership &amp; Craft
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-teal">
            Meet the Team
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            The builders, designers, and strategists behind Nitya Sundaram Productions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member) => (
            <div
              key={member.name}
              className="group relative rounded-3xl bg-white/80 backdrop-blur-xl border border-white/90 ring-1 ring-brand-earth/15 overflow-hidden shadow-[0_8px_30px_rgba(15,76,92,0.06)] hover:ring-brand-gold/60 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-[4/4] w-full overflow-hidden bg-slate-100">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                {/* LinkedIn overlay revealed on hover */}
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} on LinkedIn`}
                  className="absolute inset-0 bg-slate-950/50 backdrop-blur-[2px] flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-300"
                >
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-brand-teal shadow-lg hover:bg-brand-gold hover:text-slate-950 transition-colors">
                    <Linkedin className="w-4 h-4" />
                    <span>Connect on LinkedIn</span>
                  </span>
                </a>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold text-brand-teal">{member.name}</h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-earth mt-0.5">
                  {member.role}
                </p>
                <p className="mt-3 text-sm italic text-slate-600 leading-relaxed">
                  &ldquo;{member.quote}&rdquo;
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CultureGallery() {
  const photos = [
    {
      src: "/TechIMG/culture-standup.jpg",
      caption: "Morning Standup & Wireframing",
    },
    {
      src: "/TechIMG/culture-coding.jpg",
      caption: "Pair Programming & Code Reviews",
    },
    {
      src: "/TechIMG/culture-workshop.jpg",
      caption: "Product & UI/UX Workshops",
    },
    {
      src: "/TechIMG/culture-celebration.jpg",
      caption: "Launch Day Celebrations",
    },
    {
      src: "/TechIMG/Businesses Trust SDH_result1.webp",
      caption: "Client Discovery & Strategy",
    },
    {
      src: "/TechIMG/Dashbord_result1.webp",
      caption: "Live Product & Analytics Builds",
    },
  ];

  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-brand-earth/15 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-earth mb-3">
            Studio Life
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-teal">
            Culture Gallery
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Candid moments from our daily standups, workshops, and product launches.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {photos.map((photo) => (
            <div
              key={photo.caption}
              className="group relative aspect-[3/2] rounded-2xl overflow-hidden border border-white/90 ring-1 ring-brand-earth/15 shadow-md"
            >
              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-slate-950/60 backdrop-blur-md border border-white/15 px-3.5 py-2">
                <p className="text-xs sm:text-sm font-semibold text-white">
                  {photo.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export  { Tagline  , Story , FiveElements , MeetTheTeam , CultureGallery , Vision  , Values ,Diff};