"use client";
import React from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { LampContainer } from "@/components/ui/lamp";

export function Lamp() {
  return (
    <LampContainer>
      <motion.div
        initial={{ opacity: 0.5, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          delay: 0.2,
          duration: 0.7,
          ease: "easeInOut",
        }}
        className="max-w-3xl mx-auto text-center"
      >
        <h2 className="bg-gradient-to-br from-white via-slate-200 to-slate-400 bg-clip-text text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-transparent leading-tight">
          Ready to Transform{" "}
          <span className="text-brand-gold">Your Sector?</span>
        </h2>

        <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-slate-300 leading-relaxed">
          Partner with our engineering and design team to launch resilient
          digital products—tailored to your industry compliance, workflows, and
          long-term growth goals.
        </p>

        <div className="mt-7 flex justify-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-brand-gold hover:bg-brand-gold-hover px-6 py-3 text-xs sm:text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition-all duration-200"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </motion.div>
    </LampContainer>
  );
}
