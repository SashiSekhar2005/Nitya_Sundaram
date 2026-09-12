import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, Zap, TrendingUp, Users, Bot, FileSearch, Workflow, LineChart, ChevronDown, Menu, X } from 'lucide-react';

export default function AIStudioWebsite() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeQuestion, setActiveQuestion] = useState(null);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

  const solutions = [
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "AI & ML Website Development",
      description: "Build intelligent web applications with embedded AI capabilities. From recommendation engines to dynamic personalization, we create websites that think and adapt."
    },
    {
      icon: <Bot className="w-8 h-8" />,
      title: "AI Agents & Virtual Assistants",
      description: "Deploy conversational AI that handles customer queries, schedules appointments, and provides support across multiple channels with human-like understanding."
    },
    {
      icon: <FileSearch className="w-8 h-8" />,
      title: "Smart Data Extraction",
      description: "Automatically extract, structure, and analyze data from documents, emails, and unstructured sources using advanced NLP and computer vision."
    },
    {
      icon: <Workflow className="w-8 h-8" />,
      title: "AI Workflow Automation",
      description: "Streamline complex business processes with intelligent automation that makes decisions, routes tasks, and integrates seamlessly with your existing tools."
    },
    {
      icon: <LineChart className="w-8 h-8" />,
      title: "Predictive Analytics",
      description: "Forecast trends, identify risks, and uncover opportunities with ML models trained on your data. Make proactive decisions backed by statistical confidence."
    },
     {
      icon: <LineChart className="w-8 h-8" />,
      title: "LLM Model Trained",
      description: "Forecast trends, identify risks, and uncover opportunities with ML models trained on your data. Make proactive decisions backed by statistical confidence."
    }
  ];

  const benefits = [
    { title: "24/7 Automation", description: "Never sleep while your business grows" },
    { title: "Scalable Intelligence", description: "Grows with your business demands" },
    { title: "Precision Accuracy", description: "Eliminate human error in critical processes" },
    { title: "Competitive Edge", description: "Stay ahead with cutting-edge technology" },
    { title: "Rapid ROI", description: "See measurable results within months" },
    { title: "Future-Proof", description: "Built on latest AI advancements" }
  ];

  const faqs = [
    {
      q: "What AI/ML services does Nitya Sundaram Productions provide?",
      a: "At Nitya Sundaram Production, our AI & Machine Learning services are designed to help businesses become smarter, more efficient, and ready for the future. We use advanced algorithms and intelligent systems to transform data into actionable insights and automated solutions."
    },
    {
      q: "What is the time period for AI/ML solution development?",
      a: "The development timeline for AI/ML solutions depends on the complexity, data availability, and project scope. Simple models or integrations may take 2 to 4 weeks, while more advanced systems such as predictive analytics, computer vision, or NLP solutions can take 2 to 4 months or more."
    },
    {
      q: "How can AI help improve my business operations?",
      a: "AI can significantly enhance your business by automating repetitive tasks, improving decision-making, and increasing overall efficiency. It helps analyze large volumes of data to uncover patterns, predict trends, and generate actionable insights that support smarter strategies."
    },
    {
      q: "Why choose Nitya Sundaram Productions for AI/ML services?",
      a: "Choosing Nitya Sundaram Production means partnering with a team that blends advanced technology with purpose-driven execution. We don’t just build AI models—we craft intelligent systems tailored to your business goals. Our approach begins with understanding your challenges, data, and vision before designing scalable, ethical, and high-performing AI solutions."
    },
    
  ];

  return (
    <div className="bg-black text-white min-h-screen ">
      {/* Navigation */}
     

      {/* Hero Section */}
      <section id="home" className="relative  min-h-screen flex items-center justify-center overflow-hidden pt-16">
        

        <motion.div 
          style={{ opacity, scale }}
          className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-10 md:mt-0"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-3xl md:text-7xl font-bold mb-6 text-white">
              Empowering Intelligent Solutions for Your Business
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sm md:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto"
          >
            At Nitya Sundaram Productions, we harness the power of Artificial Intelligence (AI) and Machine Learning (ML) to build intelligent systems that drive growth, streamline operations, and elevate user experiences. Our AI & ML solutions are built with precision, innovation, and scalability — tailored to meet the unique needs of forward-thinking businesses.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
           
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-20"
          >
            <ChevronDown className="w-8 h-8 mx-auto animate-bounce text-cyan-400" />
          </motion.div>
        </motion.div>
      </section>

      {/* What We Provide */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center text-white">
              What We Provide
            </h2>
            <p className="text-lg text-slate-300 text-center max-w-4xl mx-auto mb-12">
              we specialize in delivering cutting-edge Artificial Intelligence and Machine Learning solutions that empower businesses to innovate, automate, and grow. Our expertise lies in building intelligent systems that transform complex data into actionable insights and smart automation.
            </p>
          </motion.div>

          
        </div>
      </section>

      {/* How Our Products Help Business */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-16 text-center text-black"
          >
            How Our Products Help Business
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Increase Efficiency",
                description: "Automate repetitive tasks and free your team to focus on strategic work. Our AI solutions handle data processing, customer interactions, and workflow management 24/7."
              },
              {
                title: "Data-Driven Decisions",
                description: "Transform raw data into actionable insights. Our predictive analytics and ML models help you anticipate trends, optimize operations, and stay ahead of competition."
              },
              {
                title: "Enhanced Customer Experience",
                description: "Deliver personalized, instant support with AI agents and virtual assistants that understand context and learn from every interaction."
              },
              {
                title: "Cost Reduction",
                description: "Reduce operational costs by up to 60% through intelligent automation and optimized resource allocation powered by machine learning."
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-black backdrop-blur-sm border border-slate-700 rounded-xl p-8 hover:border-cyan-400/50 transition"
              >
                <h3 className="text-2xl font-bold mb-4 text-white">{item.title}</h3>
                <p className="text-slate-300">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-16 text-center text-white"
          >
            Benefits of AI/ML Solutions
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-6">
            {benefits.map((benefit, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-slate-800/30 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-purple-400/50 transition group"
              >
                <div className="w-12 h-12 bg-slate-700 rounded-lg mb-4 flex items-center justify-center group-hover:scale-110 transition">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-slate-400">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section id="solutions" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-16 text-center text-black"
          >
            Our Solutions
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((solution, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="bg-black backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-cyan-400/50 transition group"
              >
                <div className="text-cyan-400 mb-4 group-hover:scale-110 transition inline-block">
                  {solution.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{solution.title}</h3>
                <p className="text-slate-300 text-sm">{solution.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-16 text-center text-white bg-black"
          >
            Why Choose Us
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Expertise That Delivers",
                description: "Our team combines cutting-edge AI research with practical business insight to deliver solutions that work."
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
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="bg-white backdrop-blur-sm border border-slate-700 rounded-xl p-8 hover:border-slate-600 transition"
              >
                <div className="flex items-start mb-4">
                  <span className="text-black font-bold text-2xl mr-4">✔</span>
                  <h3 className="text-2xl font-bold text-black">{item.title}</h3>
                </div>
                <p className="text-slate-700">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-16 text-center text-white"
          >
            Frequently Asked Questions
          </motion.h2>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                viewport={{ once: true }}
                className="bg-slate-800/30 backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden hover:border-cyan-400/50 transition"
              >
                <button
                  onClick={() => setActiveQuestion(activeQuestion === idx ? null : idx)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center"
                >
                  <span className="font-semibold text-lg">{faq.q}</span>
                  <ChevronDown 
                    className={`w-5 h-5 transition-transform ${activeQuestion === idx ? 'rotate-180' : ''}`}
                  />
                </button>
                
                <motion.div
                  initial={false}
                  animate={{ height: activeQuestion === idx ? 'auto' : 0 }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-4 text-slate-300">{faq.a}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    
    </div>
  );
}