import React from "react";
import { BarChart3, Megaphone, Search, Target } from "lucide-react";
import ServiceDetailTemplate from "./ServiceDetailTemplate";

export default function DigitalMarketing() {
  return (
    <ServiceDetailTemplate
      seo={{
        title: "Digital Marketing & SEO | Nitya Sundaram Productions",
        description:
          "Data-backed SEO, content strategy, and performance marketing campaigns by Nitya Sundaram Productions.",
        keywords: "Digital marketing Bhubaneswar, SEO services, performance marketing, social media growth",
      }}
      badge="Digital Marketing"
      title="Measurable Growth That Compounds"
      subtitle="Technical SEO, high-converting landing pages, and targeted campaigns built for qualified leads."
      heroImage="/TechIMG/culture-standup.jpg"
      whatYouGet={[
        {
          icon: Search,
          title: "Technical & Local SEO",
          description: "Rank higher on Google with clean schema, fast pages, and local search tuning.",
        },
        {
          icon: Target,
          title: "Performance Ads",
          description: "ROI-focused Google and Meta campaigns optimized around real conversions.",
        },
        {
          icon: Megaphone,
          title: "Content & Social",
          description: "Consistent brand storytelling that builds authority and audience trust.",
        },
        {
          icon: BarChart3,
          title: "Transparent Reporting",
          description: "Clear monthly metrics tracking traffic, cost per lead, and revenue impact.",
        },
      ]}
      compareProject={{
        title: "Low Visibility to Organic Pipeline",
        summary: "Rebuilt landing pages and technical SEO to capture high-intent search traffic.",
        beforeImage: "/TechIMG/Businesses Trust SDH_result1.webp",
        afterImage: "/TechIMG/Dashbord_result1.webp",
      }}
      mockupProject={{
        tag: "Growth Engine",
        metric: "Consistent Inbound Leads",
        title: "SEO & Conversion Funnel System",
        summary: "Paired fast landing pages with analytics tracking and targeted ad retargeting.",
        image: "/TechIMG/Dashbord_result1.webp",
      }}
      techStack={["Google Analytics 4", "Search Console", "Meta Ads", "Google Ads", "Technical SEO"]}
      testimonial={{
        quote:
          "Their team rebuilt our storefront with clarity and speed. Mobile checkouts doubled within the first month of launch.",
        name: "Priya Mohanty",
        role: "Director, Utkal Retail Co.",
        image: "/TechIMG/client-priya.jpg",
      }}
      ctaTitle="Ready to scale your qualified leads?"
      faqs={[
        {
          q: "How soon do SEO and ad campaigns show results?",
          a: "Paid campaigns generate leads within days, while technical and content SEO compounds steadily over 2–4 months.",
        },
        {
          q: "Do you manage both content and ad budgets?",
          a: "Yes. We handle creatives, copywriting, landing page optimization, and transparent ad spend reporting.",
        },
        {
          q: "Can you optimize our existing website for SEO?",
          a: "Yes. We audit Core Web Vitals, metadata, internal linking, and schema without rebuilding from scratch.",
        },
      ]}
    />
  );
}
