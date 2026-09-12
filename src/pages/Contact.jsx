import { SpotlightPreview } from '@/Animation/Soptbackground'
import {Con , Trust , Concard, Globalpre } from '@/UI/Contactelement'
import React from 'react'
import { Helmet } from "react-helmet-async";
import Faqs from '@/Textanimation.jsx/Faqs'

const Contact = () => {
  const faqs = [
    {
      q: "How can I contact Nitya Sundaram Productions ?",
      a: "You can contact Nitya Sundaram Production through our official website, email, or social media platforms. Whether you have a project inquiry, collaboration idea, or career-related question, simply reach out with your details and requirements. Our team will respond promptly to understand your needs and guide you further. We look forward to connecting and creating something meaningful together."
    },
    {
      q: "How quickly will I receive a response?",
      a: "We typically respond within 24 to 48 hours. At Nitya Sundaram Production, we value clear and timely communication. Once you reach out, our team carefully reviews your message and gets back to you as soon as possible with the next steps."
    },
    {
      q: "What information should I provide when contacting you?",
      a: "When reaching out to Nitya Sundaram Production, please share basic details about your project or inquiry. This includes your name, contact information, business or idea overview, project goals, expected timeline, and any specific requirements you may have."
    },
    {
      q: "Do you work with international clients?",
      a: "Yes, we do. Nitya Sundaram Production works with clients across the globe. Our virtual work model allows us to collaborate seamlessly with international businesses, startups, and organizations."
    },
    {
      q: "Can I contact you for partnerships or collaborations?",
      a: "Absolutely. We welcome partnerships and collaborations with individuals, startups, and organizations that share our vision and values. Whether you have a business idea, a creative project, or a strategic proposal, feel free to reach out to us.At Nitya Sundaram Production, we believe in growing together through meaningful collaborations. Share your concept with us, and let’s explore how we can create impact together."
    },
    
  ];
  return (
    <>
    <Helmet>
          
                <title>CONTACT | NITYASUNDARAM PRODUCTIONS</title>
        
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
    <Con />
    <Trust />
    <Concard />
    
    <Faqs faqs={faqs} />
    </>
  )
}

export default Contact