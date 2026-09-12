import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Globe, Code, Smartphone, Palette, Zap, TrendingUp, Users, Lock, ChevronDown, Menu, X } from 'lucide-react';

export default function AppDevelopment() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeQuestion, setActiveQuestion] = useState(null);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

  const solutions = [
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Native App Development",
      description: "High-performance Android & iOS apps using platform-specific technologies."
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Cross-Platform Apps",
      description: "Develop powerful web apps tailored to your business needs. From real-time dashboards to complex data management systems, we build scalable solutions that grow with you."
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Custom Mobile Applications",
      description: "Tailored apps designed to match your business goals."
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "UI/UX Design",
      description: "Modern, engaging designs for better user experience."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "App Maintenance & Support",
      description: "Continuous updates, bug fixes, and performance improvements."
    },
    {
      icon: <Lock className="w-8 h-8" />,
      title: "API & Third-Party Integration",
      description: "Payment gateways, maps, analytics, and more."
    }
  ];

  const benefits = [
    { title: "Fast Performance", description: "Optimized for speed to ensure smooth user experience." },
    { title: "User-Friendly Design", description: "Simple navigation with intuitive UI/UX." },
    { title: "Secure & Reliable", description: "Enterprise-grade security for data protection." },
    { title: "Cross-Platform Support", description: "Works seamlessly on Android & iOS." },
    { title: "Easy Maintenance", description: "Clean code for future upgrades." },
    { title: "Scalable Growth", description: "Apps built to support long-term expansion." }
  ];

  const faqs = [
    {
      q: "What App Services does Nitya Sundaram Production provide?",
      a: "At Nitya Sundaram Production, our App Development services are designed to turn your ideas into powerful, user-centric mobile experiences. We build high-quality applications that are beautiful, functional, and tailored to your business goals."
    },
    {
      q: "What is the time period of app development?",
      a: "The development timeline for a mobile app depends on its features, complexity, and platform requirements. A simple app may take 4 to 6 weeks, while more advanced applications with custom features, integrations, and backend systems can take 2 to 4 months or longer."
    },
    {
      q: "Do you provide ongoing support after launch?",
      a: "Yes, we offer maintenance packages including bug fixes, security updates, feature additions, and performance monitoring. Support can be hourly, monthly, or dedicated."
    },
    {
      q: "How can app development improve your business?",
      a: "App development helps your business grow by creating a direct, personalized connection with your customers. A mobile app allows you to engage users anytime, anywhere—building stronger relationships and brand loyalty.With a custom app, you can automate processes, streamline operations, and improve customer service through features like instant support, notifications, and easy access to products or services. It also helps you collect valuable user data to understand behavior, preferences, and trends—enabling smarter business decisions."
    },
    {
      q: "Why choose Nitya Sundaram Production?",
      a: "Choosing Nitya Sundaram Production means partnering with a team that truly understands vision, execution, and long-term impact. We don’t just deliver services—we build meaningful solutions tailored to your goals. Our approach combines strategy, creativity, and advanced technology to create scalable, future-ready products."
    },
    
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
             Build Powerful Mobile Experiences with App Development
            </h1>
          </div>

          <p
            className="text-sm md:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto"
          >
            We design and develop high-performance mobile applications that deliver seamless user experiences and real business value. From startups to enterprises, our expert developers craft scalable, secure, and intuitive apps that help brands connect with their audience and grow digitally.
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
              We offer end-to-end mobile app development solutions that blend creativity with advanced technology. From idea validation to launch and maintenance, our team ensures your app stands out in the competitive market.
            </p>
            <p className="text-xl text-slate-300 text-center max-w-4xl mx-auto mb-12">
             We don’t just build apps — we build digital products that solve real problems.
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
                title: "Increase Brand Visibility",
                description: "Stand out in the digital space with a powerful mobile presence. Reach more users and stay connected 24/7."
              },
              {
                title: "Boost Customer Engagement",
                description: "Create interactive experiences that keep users engaged, loyal, and satisfied."
              },
              {
                title: "Build Customer Trust",
                description: "Secure, smooth, and professional apps build credibility and confidence in your brand."
              },
              {
                title: "Scale Your Business",
                description: "Our scalable architecture grows with your business, supporting future expansion."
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
            Benefits of Our App Development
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