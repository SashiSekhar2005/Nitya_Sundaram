import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Globe, Code, Smartphone, Palette, Zap, TrendingUp, Users, Lock, ChevronDown, Menu, X } from 'lucide-react';

export default function CloudDevelopment() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeQuestion, setActiveQuestion] = useState(null);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

  const solutions = [
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Cloud Infrastructure Architecture",
      description: "We design and implement robust cloud architectures tailored to your business needs. Our solutions ensure high availability, fault tolerance, and optimal performance using industry-leading cloud platforms."
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Cloud Migration Services",
      description: "Seamlessly migrate your applications, websites, and data from on-premise or legacy systems to the cloud with zero or minimal downtime."
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Managed Cloud Hosting",
      description: "We provide fully managed hosting services, allowing you to focus on your business while we handle infrastructure operations."
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "VPS & Dedicated Server Hosting",
      description: "For businesses requiring greater control and performance, we offer VPS and dedicated server solutions optimized for stability and speed."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "DevOps & CI/CD Automation",
      description: "Speed up your existing website with advanced optimization techniques. Reduce load times, improve Core Web Vitals, and boost conversion rates."
    },
    {
      icon: <Lock className="w-8 h-8" />,
      title: "Cloud Security & Compliance",
      description: "Security is embedded at every layer of our cloud solutions. We implement enterprise-grade security practices to protect your data and applications."
    }
  ];

  const benefits = [
    { title: "High-Speed Servers", description: "Optimized for performance." },
    { title: "Secure Infrastructure", description: "Firewalls, encryption & backups." },
    { title: "24/7 Monitoring", description: "Continuous performance tracking." },
    { title: "Scalable Resources", description: "Upgrade anytime." },
    { title: "Cost Optimization", description: "Cost Optimization" },
    { title: "Disaster Recovery", description: "Backup & restore solutions" }
  ];

  const faqs = [
    {
      q: "What cloud services does Nitya Sundaram Production provide?",
      a: "At Nitya Sundaram Production, we offer a full suite of cloud services designed to make your applications faster, more scalable, and highly secure. Our cloud expertise ensures your systems are robust, flexible, and ready for growth."
    },
    {
      q: "What is the time period for cloud services?",
      a: "The timeline for cloud services depends on your specific requirements. Simple cloud setups and hosting can be completed within 3 to 7 days, while more complex tasks such as cloud migration, architecture design, and security configuration may take 2 to 6 weeks."
    },
    {
      q: "Do you provide support after launch?",
      a: "Yes, absolutely. At Nitya Sundaram Production, our partnership doesn’t end at launch. We provide continuous post-launch support, maintenance, and optimization to ensure your product performs smoothly and grows with your business."
    },
    {
      q: "Why choose Nitya Sundaram Production?",
      a: "Choosing Nitya Sundaram Production means partnering with a team that values purpose, precision, and long-term impact. We go beyond delivering services—we deeply understand your vision and transform it into powerful, scalable solutions. Our approach blends strategic thinking, creative excellence, and advanced technology to build products that truly matter."
    },
    {
      q: "What about hosting and deployment?",
      a: "We can handle everything from recommending hosting providers to complete deployment management on AWS, Google Cloud, or Vercel. We ensure optimal performance and reliability."
    },
    {
      q: "Can you integrate third-party services?",
      a: "Yes, we integrate with APIs, payment gateways, CRM systems, analytics tools, and any third-party services your business needs. Custom integrations are our specialty."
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
              Scalable Cloud & Hosting Solutions for Modern Businesses
            </h1>
          </div>

          <p
            className="text-sm md:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto"
          >
           We provide secure, high-performance cloud and hosting services that empower businesses to operate efficiently, scale effortlessly, and stay competitive in the digital era. From startups to enterprises, we deliver reliable infrastructure tailored to your needs.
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
              We offer end-to-end cloud and hosting solutions designed for performance, security, and scalability. Our experts manage everything from setup to optimization and ongoing support.
            </p>
             <p className="text-lg text-slate-300 text-center max-w-4xl mx-auto mb-12">
              We don’t just host websites — we build resilient digital infrastructures.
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
                title: "Improve Performance",
                description: "Fast-loading applications with optimized server configurations."
              },
              {
                title: "Ensure High Availability",
                description: "99.9% uptime with reliable infrastructure."
              },
              {
                title: "Enhance Security",
                description: "Advanced security protocols & data protection."
              },
              {
                title: "Support Business Growth",
                description: "Scale resources as your business grows."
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
           Our Cloud & Hosting Solutions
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
                title: "Certified Cloud Experts",
                description: "Our team combines cutting-edge web , app , cloud technologies with practical business insight to deliver solutions that work."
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