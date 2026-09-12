"use client";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
 
import { SparklesPreview } from '@/Animation/Philo'
import {Tagline, Story , Vision  , Values ,Diff} from '@/UI/Aboutelement'
import { Navlink } from '@/UI/Navilink'
import Newcard from '@/UI/Wobble'
import { Helmet } from "react-helmet-async";
import Faqs from '@/Textanimation.jsx/Faqs'


import React from 'react'


const About = () => {
  const faqs = [
    {
      q: "What is the meaning behind Nitya Sundaram Productions?",
      a: "Nitya Sundaram means “eternal beauty.” The name represents our belief in creating work that is timeless, meaningful, and impactful. It reflects a philosophy rooted in harmony, purpose, and conscious creation."
    },
    {
      q: "What is the vision of NITYA SUNDARAM PRODUCTION?",
      a: "Our vision is to create a world where technology, creativity, and purpose work together to drive meaningful change. Nitya Sundaram Production aims to empower individuals and businesses to transform their ideas into impactful realities across every industry."
    },
    {
      q: "What is your mission?",
      a: "ur mission is to transform ideas into powerful, real-world solutions through conscious innovation and execution excellence. At Nitya Sundaram Production, we aim to empower visionaries, entrepreneurs, and organizations by delivering scalable technology, creative strategy, and meaningful digital experiences."
    },
    {
      q: "How does spirituality influence your brand?",
      a: "At Nitya Sundaram Production, spirituality shapes our mindset, not our messaging. It guides how we think, create, and serve. We draw inspiration from universal values like purpose, balance, integrity, and conscious growth—helping us build technology that is ethical, meaningful, and sustainable.For us, spirituality means working with intention, respecting people, valuing relationships, and creating solutions that positively impact society. It influences our commitment to long-term value over short-term gains, collaboration over competition, and service over self-interest. This foundation allows us to build not just products—but trust, impact, and legacy."
    },
    {
      q: "What makes your culture unique?",
      a: "Our culture is built on purpose, growth, and collaboration. At Nitya Sundaram Production, we value people over titles and ideas over hierarchy. Every team member is encouraged to share, experiment, and evolve."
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
      
            <title>ABOUT | NITYASUNDARAM PRODUCTIONS</title>
    
            <meta
              name="description"
              content="Nityasundaram Productions is a professional tech agency specializing in Fullstack apps, websites, Digital Marketing , UI/UX design, SEO optimization, and custom software solutions."
            />
            <meta
              name="keywords"
              content="Nityasundaram Productions, Nityasundaram , React development agency, tech agency India, web development company, SEO services, UI UX design, React apps, software development , Digital Marketing ,web development Bhubhaneswar  "
            />
            <meta name="author" content="Nityasundaram Productions" />
            <meta name="robots" content="index, follow"></meta>
          </Helmet>
    <div className='flex flex-col '>
      <SparklesPreview />
     <div className=''>
    
      
    
    <div className=' px-2 md:px-10  place-self-center mx-auto border-2  border-gray-300  md:py-10 shadow-[0px_4px_16px_rgba(17,17,26,0.1),_0px_8px_24px_rgba(17,17,26,0.1),_0px_16px_56px_rgba(17,17,26,0.1)] bg-black text-white '>
      <p className='indent-8 font-normal '>
     <TextGenerateEffect words={words} />
      </p> 
    </div>
    <Tagline />
    <Story />
    <Vision />
    <Values />
    <Diff />
     </div>
 
      </div>
      <Faqs faqs={faqs} />
      </>
  )
}

export default About ;