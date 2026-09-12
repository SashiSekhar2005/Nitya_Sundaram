import React, { useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, Zap, TrendingUp, Users, Bot, FileSearch, Workflow, LineChart, ChevronDown, Menu, X } from 'lucide-react';


const Faqs = ({ faqs }) => {
  const [activeQuestion, setActiveQuestion] = useState(null);
    
  return (
    <section id="faq" className="py-5 px-4 sm:px-6 h-240 md:h-200 bg-black text-white lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-2xl md:text-5xl font-bold mb-16 text-center text-white bg-clip-text text-transparent"
          >
            Frequently Asked Questions
          </motion.h2>

          <div className="space-y-4 ">
            {faqs.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                viewport={{ once: true }}
                className="bg-white text-black ackdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden hover:border-cyan-400/50 transition"
              >
                <button
                  onClick={() => setActiveQuestion(activeQuestion === idx ? null : idx)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center"
                >
                  <span className="font-semibold text-[16px] md:text-lg">{faq.q}</span>
                  <ChevronDown 
                    className={`w-5 h-5 transition-transform ${activeQuestion === idx ? 'rotate-180' : ''}`}
                  />
                </button>
                
                <motion.div
                  initial={false}
                  animate={{ height: activeQuestion === idx ? 'auto' : 0 }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-4 text-slate-800 font-semibold text-[15px] md:text-lg">{faq.a}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default Faqs