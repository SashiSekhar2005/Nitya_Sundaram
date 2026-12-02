import { BackgroundBeams } from '@/Animation/Beambackground'
import { ParallaxDemo } from '@/Animation/Heroparalax'
import { Lamp } from '@/Animation/Lamp'
import { Linebackground } from '@/Animation/Lineackground'
import { Tab } from '@/Animation/Tab'
import WavyBackgroundDemo from '@/Animation/Wavy'
import Industrieselement from '@/UI/Industrieselement'
import React from 'react'
import { Helmet } from "react-helmet-async";
import Faqs from '@/Textanimation.jsx/Faqs'
import Sca from '@/UI/Scale'

const Industries = () => {
  const faqs = [
    {
      q: "Which industries do you serve?",
      a: "We build digital products for Startups & SaaS, E-Commerce, Healthcare, Logistics, Education, Manufacturing, Fintech, Real Estate, Media, and Travel."
    },
    {
      q: "Do you build industry-specific solutions or general software?",
      a: "We build both—customizing every workflow, user journey, and backend architecture around your sector instead of forcing generic templates."
    },
    {
      q: "Can startups from any industry work with you?",
      a: "Yes. We help early-stage teams validate and launch focused MVPs quickly, then scale reliably as user demand grows."
    },
    {
      q: "How do you approach industry transformation projects?",
      a: "We audit your current workflows, identify bottlenecks, and deliver practical digital upgrades—from portals to AI automation—with measurable outcomes."
    },
    {
      q: "Can you integrate with existing industry tools and platforms?",
      a: "Yes. We connect cleanly with CRMs, ERPs, payment gateways, SMS/WhatsApp APIs, and third-party cloud platforms."
    },
   
  ];
  return (
    <div>
      <Helmet>
        <title>Industries We Serve | Nitya Sundaram Productions</title>

        <meta
          name="description"
          content="Discover how Nitya Sundaram Productions builds tailored digital systems for Startups & SaaS, E-Commerce, Ed-Tech, Healthcare, Fintech, Logistics, Manufacturing, and Real Estate."
        />
        <meta
          name="keywords"
          content="Nitya Sundaram Productions industries, SaaS development, e-commerce solutions, healthcare software, fintech apps, Bhubaneswar, India"
        />
        <meta name="author" content="Nitya Sundaram Productions" />
        <meta name="robots" content="index, follow"></meta>
      </Helmet>
      <WavyBackgroundDemo />
      <Sca />
      <BackgroundBeams />
      <Industrieselement />
      <Lamp />
      <Faqs faqs={faqs} />
      
    </div>
  )
}

export default Industries