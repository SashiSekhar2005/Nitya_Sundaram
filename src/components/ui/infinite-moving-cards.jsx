"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className
}) => {
  const containerRef = React.useRef(null);
  const scrollerRef = React.useRef(null);

  useEffect(() => {
    addAnimation();
  }, []);
  const [start, setStart] = useState();
  function addAnimation() {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children);

      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        if (scrollerRef.current) {
          scrollerRef.current.appendChild(duplicatedItem);
        }
      });

      getDirection();
      getSpeed();
      setStart(true);
    }
  }
  const getDirection = () => {
    if (containerRef.current) {
      if (direction === "left") {
        containerRef.current.style.setProperty("--animation-direction", "forwards");
      } else {
        containerRef.current.style.setProperty("--animation-direction", "reverse");
      }
    }
  };
  const getSpeed = () => {
    if (containerRef.current) {
      if (speed === "fast") {
        containerRef.current.style.setProperty("--animation-duration", "25s");
      } else if (speed === "normal") {
        containerRef.current.style.setProperty("--animation-duration", "40s");
      } else {
        containerRef.current.style.setProperty("--animation-duration", "80s");
      }
    }
  };
  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 max-w-7xl rounded-2xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]",
        className
      )}>
        
      <ul
        ref={scrollerRef}
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-4 py-6",
          start && "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}>
          
        {items.map((item, idx) => (
          <li
            className="group relative flex flex-col items-center justify-center w-[125px] md:w-[165px] h-24 md:h-28 shrink-0 rounded-2xl border border-white/90 ring-1 ring-brand-earth/15 bg-white/80 backdrop-blur-xl px-4 py-3 shadow-[0_6px_20px_rgba(15,76,92,0.06)] hover:scale-110 hover:-translate-y-1.5 hover:z-30 hover:bg-gradient-to-br hover:from-amber-50 hover:via-white hover:to-teal-50 hover:ring-2 hover:ring-brand-gold hover:shadow-[0_18px_38px_rgba(229,169,60,0.28)] transition-all duration-300 ease-out cursor-pointer"
            key={item.title || idx}>
            <div className="flex items-center justify-center transition-transform duration-300 group-hover:scale-110">{item.link}</div>
            <div className="font-bold text-[11px] md:text-xs text-brand-teal group-hover:text-brand-earth mt-1.5 tracking-wide transition-colors">{item.title}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};
