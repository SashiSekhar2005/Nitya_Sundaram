"use client";;
import React, { useState } from "react";
import { cn } from "@/lib/utils";

export const Card = React.memo(({
  card,
  index,
  hovered,
  setHovered
}) => (
  <div
    onMouseEnter={() => setHovered(index)}
    onMouseLeave={() => setHovered(null)}
    className={cn(
      "rounded-lg relative bg-gray-100 dark:bg-neutral-900 overflow-hidden h-60 md:h-96 w-full  transition-all duration-300 ease-out  ",
      hovered !== null && hovered !== index && "blur-sm scale-[0.98]"
    )}>
    <img src={card.src} alt={card.title} className="h-100 w-80 absolute inset-0 p-10" />
    <div
      className={cn(
        "absolute inset-0 bg-black/50 flex flex-col justify-around py-8 px-4 transition-opacity duration-300",
        hovered === index ? "opacity-100" : "opacity-0"
      )}>
      <div
        className="text-[10px] md:text-2xl font-medium bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-200">
        {card.title}
      </div>
      <div
        className=" block text-sm md:text-xl font-medium bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-200">
        {card.des}
      </div>
      <div
        className=" block text-sm md:text-xl font-medium bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-200">
        <ul>
          {card.tag.map((tagItem) => (
            <li key={tagItem}>{tagItem}</li>
          ))}
        </ul>
      </div>
    </div>
  </div>
));

Card.displayName = "Card";

export function FocusCards({
  cards
}) {
  const [hovered, setHovered] = useState(null);

  return (
    <div
      className="grid grid-cols-2 md:grid-cols-3 gap-10 max-w-5xl mx-auto md:px-8 w-full p-2 mt-5 lg:mt-0 ">
      {cards.map((card, index) => (
        <Card
          
          key={card.title}
          des={card.des}
          tag={card.tag}
          card={card}
          index={index}
          hovered={hovered}
          setHovered={setHovered} />
      ))}
    </div>
  );
}
