import { SpotlightPreview } from '@/Animation/Soptbackground'
import {Con , Trust , Concard, Globalpre } from '@/UI/Contactelement'
import React from 'react'
import { Helmet } from "react-helmet-async";
import Faqs from '@/Textanimation.jsx/Faqs'

const Contact = () => {
  const faqs = [
    {
      q: "How can I contact Nitya Sundaram Productions?",
      a: "Use the quick quote form above, call +91 8637200635, message us on WhatsApp, or email info@nityasundaramproduction.com."
    },
    {
      q: "How quickly will I receive a response?",
      a: "We reply within 24 hours with clear next steps and schedule a discovery call if needed."
    },
    {
      q: "What information should I provide when contacting you?",
      a: "Share your goal, preferred timeline, and rough budget range—we will help refine the rest during our call."
    },
    {
      q: "Do you work with international clients?",
      a: "Yes. We collaborate with startups and businesses across India and internationally with transparent remote delivery."
    },
    {
      q: "Can we visit your office in person?",
      a: "Yes. Visit us above Axis Bank, Soro, Balasore or schedule a meeting at our Bhubaneswar office."
    },
  ];
  return (
    <>
    <Helmet>
      <title>Contact Us | Nitya Sundaram Productions</title>

      <meta
        name="description"
        content="Get in touch with Nitya Sundaram Productions in Soro, Balasore &amp; Bhubaneswar. Book a discovery call or request a quote for web, app, AI, or software development."
      />
      <meta
        name="keywords"
        content="Contact Nitya Sundaram Productions, book a call, software agency Bhubaneswar, Soro Balasore, web development quote"
      />
      <meta name="author" content="Nitya Sundaram Productions" />
      <meta name="robots" content="index, follow"></meta>
    </Helmet>
    <Con />
    <Trust />
    <Concard />
    
    <Faqs faqs={faqs} />
    </>
  )
}

export default Contact