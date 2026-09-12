import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Globe, Code, Smartphone, Palette, Zap, TrendingUp, Users, Lock, ChevronDown, Menu, X } from 'lucide-react';

export default function WebDevelopment() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeQuestion, setActiveQuestion] = useState(null);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

  const solutions = [
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Responsive Website Development",
      description: "Build stunning, mobile-first websites that look perfect on all devices. We create fast, SEO-optimized sites using modern frameworks like React, Vue, and Next.js."
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Custom Web Applications",
      description: "Develop powerful web apps tailored to your business needs. From real-time dashboards to complex data management systems, we build scalable solutions that grow with you."
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Progressive Web Apps (PWA)",
      description: "Create app-like web experiences that work offline, load instantly, and can be installed on home screens. Engage users with notifications and seamless performance."
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "E-Commerce Platforms",
      description: "Launch high-converting online stores with integrated payment gateways, inventory management, and analytics. Built for performance and customer satisfaction."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Performance Optimization",
      description: "Speed up your existing website with advanced optimization techniques. Reduce load times, improve Core Web Vitals, and boost conversion rates."
    },
    {
      icon: <Lock className="w-8 h-8" />,
      title: "Web Platform Migration",
      description: "Migrate your site from legacy systems to modern platforms without losing data or functionality. Minimal downtime, maximum efficiency."
    }
  ];

  const benefits = [
    { title: "Fast Loading", description: "Lightning-quick performance that keeps users engaged" },
    { title: "SEO Ready", description: "Built-in optimization for better search rankings" },
    { title: "Mobile First", description: "Perfect experience on every device and screen size" },
    { title: "Secure & Safe", description: "Enterprise-grade security and regular updates" },
    { title: "Easy Maintenance", description: "Clean code and documentation for long-term support" },
    { title: "Scalable Growth", description: "Architecture that grows with your business" }
  ];

  const faqs = [
    {
      q: "What website development services do you offer?",
      a: "At Nitya Sundaram Production, we provide custom website development services including business websites, e-commerce platforms, portfolio sites, landing pages, and enterprise web solutions. We design websites that are fast, secure, responsive, and conversion-focused."
    },
    {
      q: "Do you build custom websites or use templates?",
      a: "We specialize in fully custom website development. Every website is designed and developed from scratch to match your brand identity, functionality needs, and future growth plans."
    },
    {
      q: "What is the time period for website development?",
      a: "Project timelines depend on complexity. Simple websites take 2–4 weeks, while advanced platforms may take 1–3 months. We provide a clear timeline after understanding your requirements."
    },
    {
      q: "Will my website be mobile-friendly?",
      a: "Yes. All our websites are fully responsive and optimized for mobile, tablet, and desktop devices to ensure a seamless user experience."
    },
    {
      q: "Can you redesign my existing website?",
      a: "Absolutely. We modernize outdated websites with improved UI/UX, performance optimization, SEO enhancements, and security upgrades."
    },
    {
      q: "Do you provide SEO-friendly development?",
      a: "Yes. We build SEO-optimized websites with clean code, fast loading speed, and search-engine best practices to improve visibility."
    },
     {
      q: "Do you offer hosting and maintenance?",
      a: "Yes. We provide hosting setup, security management, backups, and ongoing maintenance to keep your website running smoothly."
    },
    {
      q: "Why choose Nitya Sundaram Production for website development?",
      a: "We combine creative design, technical excellence, and performance-driven strategy to build websites that generate leads, build trust, and grow your business."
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
              Build Your Digital Presence with Modern Web Development
            </h1>
          </div>

          <p
            className="text-sm md:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto"
          >
            We create fast, beautiful, and user-friendly websites and web applications. From startups to enterprises, our expert developers deliver solutions that drive growth, engagement, and conversions.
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
              We deliver end-to-end web development solutions that combine stunning design with powerful functionality. From concept to deployment, our team of experienced developers creates web experiences that engage users and drive business results. We don't just build websites—we build digital assets that work for you.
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
            How Our Web Solutions Help Business
          </h2>

          <div className="grid grid-cols-2 gap-2 md:gap-8">
            {[
              {
                title: "Increase Online Visibility",
                description: "Stand out in search results with SEO-optimized websites that attract organic traffic. Reach your target audience and grow your customer base."
              },
              {
                title: "Boost Conversions",
                description: "Design and optimize user journeys that turn visitors into customers. Every element is crafted to maximize engagement and sales."
              },
              {
                title: "Build Customer Trust",
                description: "Professional, fast, and secure websites establish credibility. Give customers confidence in your brand with a polished online presence."
              },
              {
                title: "Scale Your Business",
                description: "Build on a foundation that grows with you. Our architecture supports from startup growth to enterprise-level traffic and transactions."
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
            Benefits of Our Web Development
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
            Our Web Development Solutions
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
                title: "Expertise That Delivers",
                description: "Our team combines cutting-edge web technologies with practical business insight to deliver solutions that work."
              },
              {
                title: "Customized & Scalable",
                description: "Every project is crafted to fit your goals and engineered to grow with your needs."
              },
              {
                title: "End-to-End Support",
                description: "We guide you from consulting and strategy through development, deployment, and ongoing maintenance."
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