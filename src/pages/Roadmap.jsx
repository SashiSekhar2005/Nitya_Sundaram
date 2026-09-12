
import { Linebackground } from '@/Animation/Lineackground'
import { TimelineDemo } from '@/Animation/Timeline'
import { VortexDemo } from '@/Animation/Vortaxback'
import { LayoutTextFlipDemo } from '@/Textanimation.jsx/Layout'
import { Roadmaproduction,  Pricing } from '@/UI/Roadmapelement'
import { Helmet } from "react-helmet-async";
import Faqs from '@/Textanimation.jsx/Faqs'


import React from 'react'

const Roadmap = () => {
  const faqs = [
    {
      q: "What is the purpose of the Nitya Sundaram Productions roadmap?",
      a: "Our roadmap showcases the complete workflow and structured process we follow to transform ideas into successful digital solutions. It provides clarity on each stage—from initial discussions and strategy to design, development, launch, and growth."
    },
     {
      q: "What is the price structure of your services?",
      a: "Our pricing is customized and flexible, based on the scope, complexity, and goals of your project. We don’t follow fixed packages—every solution is tailored to deliver maximum value for your investment.After understanding your requirements, we provide a transparent proposal that includes project scope, timeline, and cost breakdown. Our focus is on fair pricing, quality execution, and long-term partnership—ensuring you receive real value, not just a service."
    },
    {
      q: "Why is a roadmap important for clients?",
      a: "A roadmap provides clear direction, transparency, and confidence throughout the project journey. It helps clients understand each stage of development, expected timelines, and key milestones—so there are no surprises along the way.At Nitya Sundaram Production, our roadmap ensures alignment between vision and execution. It allows clients to track progress, make informed decisions, and stay involved at every phase. Most importantly, it builds trust by creating a structured path from idea to successful launch and long-term growth."
    },
    {
      q: "What is the time period of any project?",
      a: "The timeline of a project depends on its scope, complexity, and specific requirements. Simple projects may take a few weeks, while more advanced solutions can extend to several months.At Nitya Sundaram Production, we provide a clear project timeline after understanding your goals and features. Our structured roadmap ensures timely delivery without compromising quality, performance, or scalability."
    },
    
  ];
  return (
    <>
    <Helmet>
          
                <title>ROADMAP | NITYASUNDARAM PRODUCTIONS</title>
        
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
    <Linebackground />
    
    <Roadmaproduction />
    <TimelineDemo />
    <Pricing />
    <Faqs faqs={faqs} />
    </>
  )
}

export default Roadmap