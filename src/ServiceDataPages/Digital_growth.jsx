import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Globe, Code, Smartphone, Palette, Zap, TrendingUp, Users, Lock, ChevronDown, Menu, X } from 'lucide-react';

export default function DigitalMarketing() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeQuestion, setActiveQuestion] = useState(null);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

  const solutions = [
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Search Engine Optimization (SEO)",
      description: "Improve organic rankings, traffic, and website authority."
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Pay-Per-Click Advertising (PPC)",
      description: "High-converting Google & social ads."
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Social Media Marketing",
      description: "Build engagement and brand loyalty."
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Content Marketing",
      description: "Blogs, videos, and creatives that convert."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Email Marketing",
      description: "Personalized campaigns to nurture leads."
    },
    {
      icon: <Lock className="w-8 h-8" />,
      title: "Conversion Rate Optimization (CRO)",
      description: "Optimize landing pages and funnels."
    },
     {
      icon: <Lock className="w-8 h-8" />,
      title: "Influencer Marketing)",
      description: "Strategic brand collaborations."
    },
     {
      icon: <Lock className="w-8 h-8" />,
      title: "Analytics & Reporting",
      description: "Track performance & growth."
    }
  ];

  const benefits = [
    { title: "Data-Driven Strategies", description: "Decisions based on real analytics." },
    { title: "Targeted Campaigns", description: "Reach the right audience at the right time." },
    { title: "Higher ROI", description: "Maximize marketing investment." },
    { title: "Brand Consistency", description: "Unified messaging across platforms." },
    { title: "Scalable Campaigns", description: "Grow marketing efforts as your business scales." },
    { title: "Performance Tracking", description: "Transparent reporting & insights." }
  ];

  const faqs = [
    {
      q: "What digital marketing services do you offer?",
      a: "At Nitya Sundaram Production, we provide complete digital marketing solutions including SEO, social media marketing, content marketing, paid advertising, email campaigns, branding strategy, and performance analytics. Our goal is to increase your online visibility, generate quality leads, and drive real business growth."
    },
    {
      q: "Do you create customized marketing strategies?",
      a: "Yes. Every business is unique, so we design custom marketing strategies based on your industry, audience, and goals. We analyze your brand, competitors, and market trends to build a plan that delivers measurable results."
    },
    {
      q: "How long does it take to see results?",
      a: "Results depend on the strategy used. Paid campaigns may show results within days or weeks, while organic growth through SEO and content marketing can take 2–4 months. We provide regular reports so you can track progress clearly."
    },
    {
      q: "Can you manage our social media platforms?",
      a: "Absolutely. We handle content planning, posting, engagement, campaign management, and analytics across all major platforms—helping you build a strong digital presence and loyal community."
    },
    {
      q: "Can you help improve our brand visibility?",
      a: "Yes. Through strategic content, targeted ads, and SEO optimization, we help your brand gain authority, recognition, and trust in the digital space."
    },
    {
      q: "Why choose Nitya Sundaram Production for digital marketing?",
      a: "We combine creativity, data-driven strategy, and AI-powered tools to deliver impactful marketing solutions. Our focus is on long-term growth, not just short-term numbers."
    }
  ];

  return (
    <div className="bg-black text-white min-h-screen ">
      {/* Navigation */}
     

      {/* Hero Section */}
      <section id="home" className="relative  min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-700"></div>
        </div>

        <div 
          className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-10 md:mt-0"
        >
          <div>
            <h1 className="text-3xl md:text-7xl font-bold mb-6 text-white">
              Drive Growth with Smart Digital Marketing Solutions
            </h1>
          </div>

          <p
            className="text-sm md:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto"
          >
           We help brands grow their online presence, attract the right audience, and convert visitors into loyal customers. Our data-driven digital marketing strategies are designed to deliver measurable results and long-term success.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
           
          </div>

          <div
            className="mt-20"
          >
            <ChevronDown className="w-8 h-8 mx-auto animate-bounce text-cyan-400" />
          </div>
        </div>
      </section>

      {/* What We Provide */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center text-white">
              What We Provide
            </h2>
            <p className="text-lg text-slate-300 text-center max-w-4xl mx-auto mb-12">
              At Nitya Sundaram Productions, we deliver end-to-end digital marketing solutions that combine creativity, analytics, and strategy. From brand awareness to lead generation, we craft campaigns that truly perform.
            </p>
            <p className="text-lg text-slate-300 text-center max-w-4xl mx-auto mb-12">
              We don’t just run ads — we build digital growth engines.
            </p>
          </div>

          
        </div>
      </section>

      {/* How Our Products Help Business */}
      <section className="py-20 px-1 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-2xl md:text-5xl font-bold mb-16 text-center text-black"
          >
           How Our Digital Marketing Solutions Help Business
          </h2>

          <div className="grid grid-cols-2 gap-2 md:gap-8">
            {[
              {
                title: "Increase Online Visibility",
                description: "Improve search rankings and brand presence across platforms."
              },
              {
                title: "Generate Quality Leads",
                description: "Target the right audience with precision campaigns."
              },
              {
                title: "Boost Conversions",
                description: "Optimize funnels to turn visitors into customers."
              },
              {
                title: "Build Brand Authority",
                description: "Establish trust and credibility in your industry."
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-black backdrop-blur-sm border border-slate-700 rounded-xl p-3 md:p-8 hover:border-cyan-400/50 transition"
              >
                <h3 className="md:text-2xl font-bold mb-4 text-white">{item.title}</h3>
                <p className="text-slate-300 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-2xl md:text-5xl font-bold mb-16 text-center text-white"
          >
           Benefits of Our Digital Marketing Services
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="bg-slate-800/30 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-purple-400/50 transition group"
              >
                <div className="w-9 h-9  md:w-12 md:h-12 bg-slate-700 rounded-lg mb-4 flex items-center justify-center group-hover:scale-110 transition">
                  <Code className="w-3 h-3 md:w-6 md:h-6 text-white" />
                </div>
                <h3 className="md:text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-slate-400 text-[10px]">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section id="solutions" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-2xl md:text-5xl font-bold mb-16 text-center text-black"
          >
            Our Digital Marketing Solutions
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((solution, idx) => (
              <div
                key={idx}
                className="bg-black backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-cyan-400/50 transition group"
              >
                <div className="text-cyan-400 mb-4 group-hover:scale-110 transition inline-block">
                  {solution.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{solution.title}</h3>
                <p className="text-slate-300 text-sm">{solution.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-2xl md:text-5xl font-bold mb-16 text-center text-white"
          >
            Why Choose Us
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Marketing Experts",
                description: "Certified professionals."
              },
              {
                title: "Customized Strategies",
                description: "Tailored to your goals."
              },
              {
                title: "End-to-End Management",
                description: "From planning to execution."
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white backdrop-blur-sm border border-slate-700 rounded-xl p-8 hover:border-slate-600 transition"
              >
                <div className="flex items-start mb-4">
                  <span className="text-black font-bold text-2xl mr-4">✔</span>
                  <h3 className="text-2xl font-bold text-black">{item.title}</h3>
                </div>
                <p className="text-slate-700">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-2xl md:text-5xl font-bold mb-16 text-center text-white"
          >
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white text-black backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden hover:border-cyan-400/50 transition"
              >
                <button
                  onClick={() => setActiveQuestion(activeQuestion === idx ? null : idx)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center"
                >
                  <span className="font-semibold text-[16px]">{faq.q}</span>
                  <ChevronDown 
                    className={`w-5 h-5 transition-transform ${activeQuestion === idx ? 'rotate-180' : ''}`}
                  />
                </button>
                
                <div
                  className="overflow-hidden"
                >
                  {activeQuestion === idx && (
                    <p className="px-6 pb-4 text-black font-medium text-sm">{faq.a}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    
    </div>
  );
}