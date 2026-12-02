"use client";
import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { SparklesPreview } from '@/Animation/Philo';
import { Tagline, Story, FiveElements, MeetTheTeam, CultureGallery, Vision, Values, Diff } from '@/UI/Aboutelement';
import { Helmet } from "react-helmet-async";
import Faqs from '@/Textanimation.jsx/Faqs';


const About = () => {
  const [showPhilosophy, setShowPhilosophy] = useState(false);
  const faqs = [
    {
      q: "What is the meaning behind Nitya Sundaram Productions?",
      a: "Nitya Sundaram means “eternal beauty.” The name represents our belief in creating work that is timeless, meaningful, and impactful. It reflects a philosophy rooted in harmony, purpose, and conscious creation."
    },
    {
      q: "What is the vision of Nitya Sundaram Productions?",
      a: "Our vision is to create a world where technology, creativity, and purpose work together to drive meaningful change. Nitya Sundaram Productions aims to empower individuals and businesses to transform their ideas into impactful realities across every industry."
    },
    {
      q: "What is your mission?",
      a: "Our mission is to transform ideas into powerful, real-world solutions through conscious innovation and execution excellence. At Nitya Sundaram Productions, we aim to empower visionaries, entrepreneurs, and organizations by delivering scalable technology, creative strategy, and meaningful digital experiences."
    },
    {
      q: "How does spirituality influence your brand?",
      a: "At Nitya Sundaram Productions, spirituality shapes our mindset, not our messaging. It guides how we think, create, and serve. We draw inspiration from universal values like purpose, balance, integrity, and conscious growth—helping us build technology that is ethical, meaningful, and sustainable. For us, spirituality means working with intention, respecting people, valuing relationships, and creating solutions that positively impact society. It influences our commitment to long-term value over short-term gains, collaboration over competition, and service over self-interest. This foundation allows us to build not just products—but trust, impact, and legacy."
    },
    {
      q: "What makes your culture unique?",
      a: "Our culture is built on purpose, growth, and collaboration. At Nitya Sundaram Productions, we value people over titles and ideas over hierarchy. Every team member is encouraged to share, experiment, and evolve."
    },
    
  ];

  const words = `

At Nitya Sundaram Production, our philosophy is rooted in clarity, purpose, and long-term value. We believe technology should simplify complexity, empower businesses, and create meaningful impact. Every solution we create is guided by thoughtful strategy, clean execution, and a deep understanding of real-world needs. Our work is driven by intention—building reliable, scalable systems designed to grow alongside our clients.

We focus on future-ready digital solutions that balance innovation with practicality. Sustainability is central to our process, ensuring everything we build is aligned with long-term business goals. Success for us is not defined by speed, but by impact—helping businesses operate smarter, scale efficiently, and build strong digital foundations.

Nitya Sundaram Production is a boutique creative studio founded on Execution Excellence. We partner with visionaries who seek more than results—they seek legacy. By bridging the gap between high-level ideas and technical execution, we transform complex visions into powerful digital experiences without losing their creative soul.

We approach every project as a partnership, blending creativity, technology, and business intelligence to deliver meaningful, measurable outcomes. We don’t chase quick wins—we build foundations.

At Nitya Sundaram Production, technology serves people. Through mindful design and ethical development, we create solutions that inspire trust, clarity, and lasting growth.

Where vision meets precision—and ideas become legacy.
`;
  return (
    <>
    <Helmet>
      <title>About Us | Nitya Sundaram Productions</title>

      <meta
        name="description"
        content="Learn about Nitya Sundaram Productions—our philosophy of clarity and Execution Excellence, our story inspired by the five elements, and our vision for ethical, future-ready technology."
      />
      <meta
        name="keywords"
        content="About Nitya Sundaram Productions, tech studio Odisha, digital agency philosophy, Execution Excellence, Bhubaneswar, Balasore"
      />
      <meta name="author" content="Nitya Sundaram Productions" />
      <meta name="robots" content="index, follow"></meta>
    </Helmet>
    <div className='flex flex-col'>
      <SparklesPreview />

      {/* Concise ~40-word Mission Statement + Read Our Philosophy Toggle */}
      <section className="relative bg-brand-surface py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-brand-earth/15 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 left-1/4 h-64 w-64 rounded-full bg-brand-gold/15 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-brand-teal/10 blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto rounded-3xl bg-white/80 backdrop-blur-xl border border-white/90 ring-1 ring-brand-earth/15 p-6 sm:p-10 shadow-[0_8px_30px_rgba(15,76,92,0.06)] text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-earth mb-4">
            Our Mission
          </span>

          <p className="text-base sm:text-xl md:text-2xl font-semibold text-brand-teal leading-relaxed">
            At Nitya Sundaram Productions, we partner with visionaries to turn ambitious ideas into scalable, human-centered digital products. Guided by Execution Excellence and mindful design, we build reliable web, mobile, AI, and cloud systems that create lasting value.
          </p>

          <button
            type="button"
            aria-expanded={showPhilosophy}
            onClick={() => setShowPhilosophy((prev) => !prev)}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-gold hover:bg-brand-gold-hover px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-950 shadow-sm transition-colors cursor-pointer"
          >
            <span>{showPhilosophy ? "Hide our philosophy" : "Read our philosophy"}</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                showPhilosophy ? "rotate-180" : ""
              }`}
            />
          </button>

          <AnimatePresence initial={false}>
            {showPhilosophy && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="overflow-hidden text-left"
              >
                <div className="mt-6 pt-6 border-t border-brand-earth/15 space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
                  {words.trim()}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <Tagline />
      <Story />
      <FiveElements />
      <MeetTheTeam />
      <CultureGallery />
      <Vision />
      <Values />
      <Diff />
    </div>
      <Faqs faqs={faqs} />
      </>
  )
}

export default About ;