import { AuroraBackgroundDemo } from '@/Animation/Aurobackground'
import { Bentocard } from '@/Animation/Bentocard'
import Comparecard from '@/Animation/Compare'
import { HeroScroll } from '@/Animation/Containerscroll'
import { SVGMask } from '@/Animation/Masktext'
import { Meteorcard } from '@/Animation/Meteorcard'
import { StickyScrollReveal } from '@/Animation/Stickyscrool'
import Faqs from '@/Textanimation.jsx/Faqs'
import Serviceelement from '@/UI/Serviceelement'
import React from 'react'
import { Helmet } from "react-helmet-async";

const Services = () => {
  const faqs = [
    {
      q: "What services does Nitya Sundaram Productions provide?",
      a: "Nitya Sundaram Production offers end-to-end technology and creative services designed to turn ideas into impactful digital solutions. Our expertise includes Artificial Intelligence & Machine Learning, Web Development, Mobile App Development, Custom Software Development, UI/UX and Branding Design, Digital Marketing, Social Media & Content Marketing, Cloud Setup & Hosting, and Cyber Security."
    },
    {
      q: "Do you build custom solutions or use templates?",
      a: "We specialize in building fully custom solutions tailored to your unique goals and requirements. At Nitya Sundaram Production, we don’t rely on one-size-fits-all templates. Every project is thoughtfully designed and developed from scratch to match your brand, functionality needs, and future growth plans."
    },
    {
      q: "Can you help from idea to product launch?",
      a: "Yes, absolutely. We guide you through the complete journey—from idea validation and strategy to design, development, testing, and final launch. At Nitya Sundaram Production, we manage every stage with precision and care to ensure your concept becomes a successful, market-ready product.Even after launch, we continue to support, optimize, and scale your solution to ensure long-term growth and performance."
    },
    {
      q: "What is the time period of your service?",
      a: "The timeline for our services depends on the scope, complexity, and requirements of your project. Small projects may take a few weeks, while larger, more complex solutions can take several months."
    },
   
  ];
  return (
    <>
    <Helmet>
          
                <title>SERVICES | NITYASUNDARAM PRODUCTIONS</title>
        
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
    <AuroraBackgroundDemo />
    <SVGMask />
    <Serviceelement />
    
    <Meteorcard />
    <StickyScrollReveal />
    <Faqs faqs={faqs} />
    
    

    </>
  )
}

export default Services