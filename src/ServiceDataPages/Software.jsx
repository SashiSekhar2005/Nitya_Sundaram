import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Globe, Code, Smartphone, Palette, Zap, TrendingUp, Users, Lock, ChevronDown, Menu, X } from 'lucide-react';

export default function SoftwareDevelpoment() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeQuestion, setActiveQuestion] = useState(null);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

  const solutions = [
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Custom Software Development",
      description: "We create tailor-made software solutions designed specifically for your business processes, challenges, and goals. Every system is built from scratch to ensure maximum efficiency and flexibility."
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Enterprise Software Solutions",
      description: "We help startups and enterprises build cloud-based SaaS platforms with secure infrastructure and subscription-based models."
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "SaaS Product Development",
      description: "Create app-like web experiences that work offline, load instantly, and can be installed on home screens. Engage users with notifications and seamless performance."
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "CRM & ERP Development",
      description: "Manage customers, sales, finance, and operations efficiently with intelligent CRM and ERP solutions."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "API Development & System Integration",
      description: "We build secure APIs and integrate third-party tools to enhance system functionality."
    },
    {
      icon: <Lock className="w-8 h-8" />,
      title: "Legacy Software Modernization",
      description: "Upgrade outdated systems to modern technologies without losing your valuable data."
    }
  ];

  const benefits = [
    { title: "Custom-Built Solutions", description: "Tailored to your exact requirements." },
    { title: "High Performance", description: "Fast, reliable, and optimized systems." },
    { title: "Secure Architecture", description: "Perfect experience on every device and screen size" },
    { title: "Scalable Design", description: "Built to grow with your business." },
    { title: "Easy Integration", description: "Connect with existing systems." },
    { title: "Ongoing Support", description: "Continuous maintenance & upgrades." }
  ];

  const faqs = [
    {
      q: "What software development services do you offer?",
      a: "At Nitya Sundaram Production, we provide custom software development tailored to your business needs. Our services include web-based applications, enterprise systems, automation tools, CRM/ERP solutions, and scalable cloud-based platforms. Every solution is designed to improve efficiency, security, and long-term performance."
    },
    {
      q: "Do you build custom software or use ready-made solutions?",
      a: "We specialize in fully custom software development. We build systems from scratch based on your requirements, workflows, and future goals—ensuring flexibility, scalability, and originality."
    },
    {
      q: "What is the time period for software development?",
      a: "The timeline depends on project complexity and features. Simple software may take 4–6 weeks, while advanced systems can take 2–6 months or more. After understanding your needs, we provide a detailed timeline and milestones."
    },
    {
      q: "Can you modernize existing software?",
      a: "Yes. We upgrade, optimize, and modernize legacy systems to improve performance, security, and usability. This includes feature enhancements, UI upgrades, and cloud migration."
    },
    {
      q: "How secure is your software development process?",
      a: "Security is our priority. We follow best practices including data encryption, secure authentication, regular testing, and compliance standards to protect your systems and user data."
    },
    {
      q: "Why choose Nitya Sundaram Productions for software development?",
      a: "We combine strategic thinking, technical excellence, and AI-driven efficiency to deliver powerful software solutions. Our focus is on quality execution, scalability, and long-term value—not just development."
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
              Custom Software Development for Smart Businesses
            </h1>
          </div>

          <p
            className="text-sm md:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto"
          >
            We design and develop powerful, scalable, and secure software solutions that streamline operations, improve efficiency, and drive business growth. From startups to enterprises, we turn complex ideas into reliable digital products.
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
             At Nitya Sundaram Productions, we deliver end-to-end software development services tailored to your business needs. From concept to deployment and support, we build software that solves real-world problems.
            </p>
            <p className="text-lg text-slate-300 text-center max-w-4xl mx-auto mb-12">
             We don’t just write code — we create intelligent business solutions.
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
            How Our Software Solutions Help Business
          </h2>

          <div className="grid grid-cols-2 gap-2 md:gap-8">
            {[
              {
                title: "Automate Operations",
                description: "Reduce manual tasks and improve productivity."
              },
              {
                title: "Improve Decision Making",
                description: "Data-driven systems for smarter business insights."
              },
              {
                title: "Enhance Customer Experience",
                description: "Professional, fast, and secure websites establish credibility. Give customers confidence in your brand with a polished online presence."
              },
              {
                title: "Scale Your Business",
                description: "Our solutions help you identify new revenue opportunities and optimize existing processes.."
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