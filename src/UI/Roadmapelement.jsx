import React from "react";

function Roadmaproduction() {
  return (
    <section
      id="approach"
      className="py-12 md:py-24 bg-black text-white overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="scroll-reveal text-center">
          <h2 className="md:text-3xl lg:text-5xl font-bold md:mb-8 font-heading">
            Our Production Approach
          </h2>
          <div className="w-20 h-1.5 bg-indigo-500 mx-auto mb-10 rounded-full"></div>
          <p className= " text-sm md:text-xl text-slate-200 leading-relaxed font-light">
            We don’t rush execution. We refine it. Each phase—discovery, research, design, development, and launch—is approached with thoughtful planning and meticulous attention to detail. This allows us to deliver solutions that are not only visually refined but technically robust and future-ready.
          </p>
          <p className= " text-sm md:text-xl text-slate-200 leading-relaxed font-light">
            Beyond launch, our partnership continues. We provide ongoing support, optimization, and scaling strategies to ensure your product evolves with your business. Our roadmap is not just a process—it is a promise. A promise of quality, transparency, and results that create lasting impact.
          </p>
          <h1 className="text-lg md:text-2xl font-semibold mt-2">Your journey. Our execution. A legacy in the making.</h1>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="md:p-4">
              <div className="text-3xl font-bold text-indigo-400 mb-1">
                Agile
              </div>
              <div className="text-xs uppercase tracking-widest text-white">
                Methodology
              </div>
            </div>
            <div className="md:p-4">
              <div className="text-3xl font-bold text-purple-400 mb-1">
                24/7
              </div>
              <div className="text-xs uppercase tracking-widest text-white">
                Monitoring
              </div>
            </div>
            <div className="md:p-4">
              <div className="text-3xl font-bold text-pink-400 mb-1">Clear</div>
              <div className="text-xs uppercase tracking-widest text-white">
                Docs
              </div>
            </div>
            <div className="md:p-4">
              <div className="text-3xl font-bold text-blue-400 mb-1">Zero</div>
              <div className="text-xs uppercase tracking-widest text-white">
                Friction
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
          <div className="lg:col-span-1 scroll-reveal">
            <h2 className="text-4xl font-bold text-slate-900 mb-6 font-heading">
              Transparent Pricing Architecture
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              Pricing isn't a fixed number; it's a reflection of the scope,
              technical complexity, and required velocity of your project. We
              adopt a value-driven approach where every dollar spent is mapped
              directly to a business outcome.
            </p>
            <div className="flex items-center space-x-4 p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
              <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                !
              </div>
              <p className="text-sm text-indigo-900 font-medium">
                We offer flexible payment milestones tied to production
                deliverables.
              </p>
            </div>
          </div>
        
      </div>
    </section>
  );
}

export { Roadmaproduction , Pricing } ;
