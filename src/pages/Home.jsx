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
import TrustBar from "@/UI/Trustbar.jsx";
import StudioMosaic from "@/UI/StudioMosaic.jsx";
import HowWeWork from "@/UI/HowWeWork.jsx";
import ClientVoices from "@/UI/ClientVoices.jsx";

const Home = () => {
  const faqs = [
    {
      q: "What is Nitya Sundaram Productions?",
      a: "We are a creative technology studio in Odisha building scalable web platforms, mobile apps, AI automation, and cloud systems with clarity and precision."
    },
    {
      q: "What makes Nitya Sundaram Productions different?",
      a: "We work as long-term product partners—combining clean design, reliable full-stack engineering, and transparent timelines instead of rushed templates."
    },
    {
      q: "What services do you provide?",
      a: "We deliver AI & Machine Learning, Website & Mobile App Development, Custom Software, UI/UX Design, Digital Marketing, and Cloud & DevOps."
    },
    {
      q: "Can you help from idea to launch?",
      a: "Yes. We handle discovery, wireframes, UI/UX, full-stack development, testing, deployment, and post-launch optimization under one roof."
    },
    {
      q: "How do I start a project with you?",
      a: "Book a free discovery call via our Contact page, phone, or WhatsApp. We reply within 24 hours with a clear roadmap and quote."
    },
  ];
  return (
    <div>
      <Helmet>
        <title>Nitya Sundaram Productions | Web, App, AI &amp; Digital Solutions</title>

        <meta
          name="description"
          content="Nitya Sundaram Productions is a full-service technology and creative studio in Odisha building scalable web platforms, mobile apps, AI solutions, custom software, and digital growth systems."
        />
        <meta
          name="keywords"
          content="Nitya Sundaram Productions, React development agency, tech agency India, web development company, mobile app development, AI solutions, custom software, digital marketing, web development Bhubaneswar, Balasore"
        />
        <meta name="author" content="Nitya Sundaram Productions" />
        <meta name="robots" content="index, follow"></meta>
      </Helmet>
      <VortexDemo />
      <TrustBar />

      <Essence />
      <Scrollitem />
      <div className="bg-brand-surface border-t border-brand-earth/15 pt-14 pb-4 text-center px-4">
        <span className="inline-flex items-center rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-earth mb-3">
          Technologies
        </span>
        <h2 className="text-2xl sm:text-4xl md:text-5xl text-brand-teal font-extrabold tracking-tight">
          Our Tech Stack
        </h2>
      </div>
      <InfiniteMovingCardsDemo />
      <HeroScroll />
      <ParallaxDemo />
      <StudioMosaic />
      <HowWeWork />
      <ClientVoices />
      <Typewriter />
      <Faqs faqs={faqs} />
      

      
      
    </div>
  );
};

export default Home;
