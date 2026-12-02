import React from "react";
import { Helmet } from "react-helmet-async";
import { ParallaxDemo } from "@/Animation/Heroparalax.jsx";
import HowWeWork from "@/UI/HowWeWork.jsx";
import { Typewriter } from "@/Textanimation.jsx/Typewrite.jsx";

const Work = () => {
  return (
    <div className="pt-16 lg:pt-0 bg-brand-surface">
      <Helmet>
        <title>Our Work | Nitya Sundaram Productions</title>
        <meta
          name="description"
          content="Explore selected web, mobile app, AI, e-commerce, and cloud engineering projects delivered by Nitya Sundaram Productions."
        />
        <meta
          name="keywords"
          content="Nitya Sundaram Productions portfolio, case studies, web development work, mobile app projects, AI solutions, Bhubaneswar"
        />
        <meta name="author" content="Nitya Sundaram Productions" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <ParallaxDemo />
      <HowWeWork />
      <Typewriter />
    </div>
  );
};

export default Work;
