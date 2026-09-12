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

const Industries = () => {
  const faqs = [
    {
      q: "Which industries do you serve?",
      a: "We serve a wide range of industries and sectors. At Nitya Sundaram Production, we work with startups, entrepreneurs, enterprises, and social initiatives across technology, education, healthcare, e-commerce, finance, real estate, media, sustainability, and more."
    },
    {
      q: "Do you build industry-specific solutions or general software?",
      a: "We build both. At Nitya Sundaram Production, we create industry-specific solutions tailored to unique business challenges, as well as general-purpose software designed for broad use.Our team studies your industry, users, and goals to develop custom systems that fit your exact requirements. Whether you need a specialized platform or a versatile digital product, we ensure it is scalable, secure, and future-ready."
    },
    {
      q: "Can startups from any industry work with you?",
      a: "Yes, absolutely. We welcome startups from all industries and sectors. At Nitya Sundaram Production, we believe innovation has no boundaries. Whether you’re in technology, education, healthcare, e-commerce, sustainability, media, or any other field, we adapt our expertise to fit your vision.We specialize in supporting early-stage ideas and transforming them into scalable, market-ready products. From strategy to execution, we partner with startups to build strong digital foundations and long-term growth."
    },
    {
      q: "How do you approach industry transformation projects?",
      a: "We approach industry transformation with a strategic, research-driven mindset. First, we deeply understand the industry landscape, challenges, and opportunities. Then, we collaborate closely with stakeholders to define clear goals and long-term impact.At Nitya Sundaram Production, we combine innovation, technology, and creative thinking to design scalable solutions that drive real change. From digital modernization to AI integration and process optimization, every step is focused on efficiency, sustainability, and measurable results.Our goal is not just to upgrade systems—but to redefine how industries operate, grow, and innovate."
    },
    {
      q: "Can you integrate with existing industry tools and platforms?",
      a: "Yes, absolutely. We specialize in seamless integration with your existing tools, platforms, and systems. Whether it’s CRMs, ERPs, cloud services, payment gateways, analytics tools, or third-party APIs, we ensure everything works together smoothly.At Nitya Sundaram Production, we focus on building flexible and scalable architectures that enhance your current setup rather than replacing it unnecessarily."
    },
   
  ];
  return (
    <div>
      <Helmet>
            
                  <title>INDUSTRIES | NITYASUNDARAM PRODUCTIONS</title>
          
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
      <WavyBackgroundDemo />
      <BackgroundBeams />
      <Industrieselement />
      <Lamp />
      <Faqs faqs={faqs} />
      
    </div>
  )
}

export default Industries