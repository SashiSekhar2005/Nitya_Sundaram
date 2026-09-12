import React from "react";
import WavyBackgroundDemo from "../Animation/Wavy.jsx";
import CanvasRevealEffectDemo from "../Animation/Revel.jsx";
import ThreeDCardDemo from "@/Animation/Dcard.jsx";
import { Essence, Scrollitem } from "@/UI/Homeelement.jsx";
import Focus from "@/Animation/Card.jsx";
import TextSequence from "@/UI/Homeanimation.jsx";
import { Macbook } from "@/UI/Mac.jsx";
import Sca from "@/UI/Scale.jsx";
import { InfiniteMovingCardsDemo } from "@/UI/Svg.jsx";
import { Globehome } from "@/UI/Homemap.jsx";
import { AppleCards } from "@/Animation/Applec.jsx";
import { CardSpot } from "@/Animation/Spotcard.jsx";
import { HeroScroll } from "@/Animation/Containerscroll.jsx";
import { ParallaxDemo } from "@/Animation/Heroparalax.jsx";
import { VortexDemo } from "@/Animation/Vortaxback.jsx";
import { Typewriter } from "@/Textanimation.jsx/Typewrite.jsx";
import { MorphingText } from "@/components/ui/morphing-text.jsx";
import { Helmet } from "react-helmet-async";
import Faqs from "@/Textanimation.jsx/Faqs.jsx";

const Home = () => {
  const faqs = [
    {
      q: "What is NityaSundaram Productions?",
      a: "Nitya Sundaram Productions is a boutique creative and technology studio dedicated to transforming ideas into impactful digital solutions. We specialize in blending strategy, creativity, and advanced technology to build scalable products, powerful brands, and future-ready systems. Rooted in purpose and execution excellence, we work with visionaries across industries to turn concepts into reality—focusing on innovation, sustainability, and long-term value."
    },
    {
      q: "What makes NityaSundaram Productions different?",
      a: "Nitya Sundaram Production stands apart through its purpose-driven approach to technology and creativity. We don’t just deliver services—we build partnerships, invest time, and deeply understand every vision we work on. Our process blends strategic thinking, artistic expression, and advanced technical execution to create solutions that are meaningful, scalable, and future-ready."
    },
    {
      q: "What services do you provide?",
      a: "At Nitya Sundaram Production, we offer a complete range of technology and creative services designed to bring your vision to life. Our expertise includes Artificial Intelligence & Machine Learning, Web Development, Mobile App Development, Custom Software Development, UI/UX and Branding Design, Digital Marketing, Social Media and Content Marketing, Cloud Setup & Hosting, and Cyber Security."
    },
    {
      q: "Can you help from idea to launch?",
      a: "Yes, absolutely. At Nitya Sundaram Production, we support you through the entire journey—from concept to completion. We start by understanding your idea, refining the strategy, and shaping the vision. From there, we handle research, design, development, testing, and final deployment."
    },
    {
      q: "How do I start a project with you?",
      a: "Getting started is simple. Reach out to us through our contact form, email, or social channels and share your idea or requirements. We’ll schedule a discovery call to understand your vision, goals, and expectations.From there, we create a clear strategy, timeline, and customized proposal tailored to your project. Once everything is aligned, we begin the execution process and turn your vision into reality."
    },
   
  ];
  return (
    <div>
      <Helmet>
        <title>NITYASUNDARAM PRODUCTIONS</title>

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
      <VortexDemo />

      <Essence />
      <Scrollitem />
      <h1 className="mx-auto text-center text-2xl md:text-5xl py-5 bg-black text-white font-bold  ">
        {" "}
        OUR TECH STACK
      </h1>
      <InfiniteMovingCardsDemo />
      <HeroScroll />
      <ParallaxDemo />
      <Typewriter />
      <Faqs faqs={faqs} />
      

      
      
    </div>
  );
};

export default Home;
