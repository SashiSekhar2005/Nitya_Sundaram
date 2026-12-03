
 


import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import TextType from "@/components/ui/TextType";

const items = [
  {
    title: "WELCOME TO THE WORLD OF INNOVATION",
    subtitle: "WHERE IDEAS BECOME REALITY",
  },
  {
    title: "TECHNOLOGY IS TRANSFORMING EVERYTHING",
    subtitle: "CREATING.DESIGNING.BUILDING.INNOVATING",
  },
  {
    title: "WEB . MOBILE . AI . SOFTWARE",
    subtitle: "WHEN INTELLIGENCE MEETS HUMAN TOUCH",
  },
  {
    title: "NITYA SUNDARAM PRODUCTIONS",
    subtitle: "EVERY CRAFT IS TOUCHED WITH FEELING",
  },
];

const titles = items.map((item) => item.title);

export default function TextSequence() {
  const [index, setIndex] = useState(0);

  return (
    <div className="w-full flex items-center justify-center text-white overflow-hidden px-2 sm:px-4">
      <div className="text-center space-y-3 sm:space-y-4 max-w-7xl mx-auto w-full">
        <TextType
          as="h1"
          text={titles}
          typingSpeed={65}
          pauseDuration={2000}
          deletingSpeed={35}
          deleteMode="backspace"
          typeEffect="fade"
          cursorStyle="bar"
          cursorGlide
          showCursor
          onSentenceComplete={(_, completedIndex) =>
            setIndex((completedIndex + 1) % items.length)
          }
          className="whitespace-nowrap text-[clamp(0.85rem,3.1vw,3.1rem)] font-black tracking-wide leading-tight min-h-[1.35em]"
        />

        <AnimatePresence mode="wait">
          <motion.h2
            key={index}
            initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="whitespace-nowrap text-[clamp(0.7rem,1.65vw,1.6rem)] font-semibold tracking-wider text-white/90"
          >
            {items[index].subtitle}
          </motion.h2>
        </AnimatePresence>
      </div>
    </div>
  );
}
