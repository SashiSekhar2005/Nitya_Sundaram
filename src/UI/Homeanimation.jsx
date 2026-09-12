
 


import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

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

const lineVariants = {
  hidden: {
    opacity: 0,
    y: 20,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    filter: "blur(8px)",
    transition: {
      duration: 0.4,
      ease: "easeIn",
    },
  },
};

export default function TextSequence() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 4000); // matches video pacing
    return () => clearInterval(interval);
  }, []);

  return (
    <div className=" w-full flex items-center justify-center text-white overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          className="text-center space-y-3"
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <motion.h1
            variants={lineVariants}
            className="text-xl md:text-7xl font-black tracking-wide "
          >
            {items[index].title}
          </motion.h1>

          <motion.h2
            variants={lineVariants}
            className="text-sm md:text-4xl font-semibold tracking-wide "
          >
            {items[index].subtitle}
          </motion.h2>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
