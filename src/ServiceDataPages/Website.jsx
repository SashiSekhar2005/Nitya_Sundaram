import React from "react";
import { Globe, Gauge, Search, Smartphone } from "lucide-react";
import ServiceDetailTemplate from "./ServiceDetailTemplate";

export default function WebDevelopment() {
  return (
    <ServiceDetailTemplate
      seo={{
        title: "Website Development | Nitya Sundaram Productions",
        description:
          "Fast, SEO-ready, mobile-first websites and custom web applications crafted by Nitya Sundaram Productions.",
        keywords: "Website development Bhubaneswar, React web agency, e-commerce websites, SEO web design",
      }}
      badge="Website Development"
      title="Fast, Conversion-Focused Websites"
      subtitle="Custom, mobile-first websites and web apps engineered for speed, clarity, and search visibility."
      heroImage="/TechIMG/Businesses Trust SDH_result1.webp"
      whatYouGet={[
        {
          icon: Globe,
          title: "Custom Web Design",
          description: "Tailored UI/UX crafted around your brand—never generic one-size templates.",
        },
        {
          icon: Smartphone,
          title: "Mobile-First Layouts",
          description: "Responsive across phones, tablets, and desktops with clean touch navigation.",
        },
        {
          icon: Gauge,
          title: "High-Speed Performance",
          description: "Optimized assets and clean React code for fast Core Web Vitals scores.",
        },
        {
          icon: Search,
          title: "SEO-Ready Structure",
          description: "Semantic markup, clean URLs, and metadata built to rank on search engines.",
        },
      ]}
      compareProject={{
        title: "Legacy Site to Modern Storefront",
        summary: "Redesigned a slow catalog site into a fast, mobile-ready conversion storefront.",
        beforeImage: "/TechIMG/Businesses Trust SDH.jpg",
        afterImage: "/TechIMG/Dashbord_result1.webp",
      }}
      mockupProject={{
        tag: "E-Commerce",
        metric: "2x Mobile Checkouts",
        title: "Omnichannel D2C & B2B Storefront",
        summary: "Instant product filtering, GST invoicing, and seamless mobile checkout.",
        image: "/TechIMG/Dashbord_result1.webp",
      }}
      techStack={["React", "Next.js", "Tailwind CSS", "Node.js", "Vite", "PostgreSQL"]}
      testimonial={{
        quote:
          "Their team rebuilt our storefront with clarity and speed. Mobile checkouts doubled within the first month of launch.",
        name: "Priya Mohanty",
        role: "Director, Utkal Retail Co.",
        image: "/TechIMG/client-priya.jpg",
      }}
      ctaTitle="Ready to launch a high-converting website?"
      faqs={[
        {
          q: "How long does a custom website take?",
          a: "Business websites typically launch in 2–4 weeks, while custom web platforms and e-commerce stores take 4–8 weeks.",
        },
        {
          q: "Will my website work smoothly on mobile?",
          a: "Yes. Every page is designed mobile-first and tested across phones, tablets, and desktop viewports.",
        },
        {
          q: "Do you handle hosting and post-launch updates?",
          a: "Yes. We provide managed cloud hosting, SSL security, backups, and ongoing feature support.",
        },
      ]}
    />
  );
}
