"use client";
import React from "react";
import { StickyScroll } from "@/components/ui/sticky-scroll-reveal";


const content = [
  {
    title: "Our Approach",
    description:
      "We combine human effort with artificial intelligence to accelerate development while preserving quality and creativity. Your time, our dedication, and intelligent systems—together creating extraordinary results.",
    content: (
      <div className="flex h-full w-full items-center justify-center text-white">
        <img
          src="https://plus.unsplash.com/premium_photo-1661331605278-7a9fb19bfc35?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y29ycG9yYXRlJTIwdGVhbXN8ZW58MHwwfDB8fHww"
          width={300}
          height={300}
          className="h-full w-full object-cover"
          alt="linear board demo" />
      </div>
    ),
  },
  {
    title: "Our Promise",
    description:
      "We promise to deliver more than technology—we deliver value, trust, and long-term partnership. Every project is approached with dedication, transparency, and execution excellence. We commit to understanding your vision deeply and transforming it into powerful, scalable solutions. Our promise is simple: uncompromised quality, intelligent innovation, and results that create lasting impact.",
    content: (
      <div className="flex h-full w-full items-center justify-center text-white">
        <img
          src="https://plus.unsplash.com/premium_photo-1683880731584-fc1a15165a83?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y29ycG9yYXRlJTIwdGVhbXN8ZW58MHwwfDB8fHww"
          width={300}
          height={300}
          className="h-full w-full object-cover"
          alt="linear board demo" />
      </div>
    ),
  },
  {
    title: "Our Commitment",
    description:
      "We are committed to your growth, your vision, and your success. From concept to execution, we stand beside you as a trusted partner. Our commitment is to deliver excellence through innovation, precision, and integrity—ensuring every solution is scalable, secure, and future-ready. We invest our time, expertise, and intelligence to help you build not just products, but lasting impact.",
    content: (
      <div className="flex h-full w-full items-center justify-center text-white">
        <img
          src="https://plus.unsplash.com/premium_photo-1661429002035-1a48a1f78cf6?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzd8fGNvcnBvcmF0ZSUyMHRlYW1zfGVufDB8MHwwfHx8MA%3D%3D"
          width={300}
          height={300}
          className="h-full w-full object-cover"
          alt="linear board demo" />
      </div>
    ),
  },
  {
    title: "Our Principle",
    description:
      "We believe in purpose before profit and quality before compromise. Every decision we make is guided by integrity, innovation, and long-term vision. We value conscious creation—where technology serves humanity and every solution is built with responsibility, precision, and care. Our principle is simple: create meaningful impact, deliver timeless excellence, and build legacies that endure.",
    content: (
      <div className="flex h-full w-full items-center justify-center text-white">
        <img
          src="https://plus.unsplash.com/premium_photo-1661490672797-7a6e4f1ba3d9?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          width={300}
          height={300}
          className="h-full w-full object-cover"
          alt="linear board demo" />
      </div>
    ),
  },
];
export function StickyScrollReveal() {
  return (
    <div className="w-full  mt-2">
      <StickyScroll content={content} />
    </div>
  );
}
