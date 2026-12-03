import React from "react";
import { motion } from "framer-motion";

export function WhatsAppIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.348.613 4.642 1.778 6.664L2.56 29.59l7.084-1.858A13.28 13.28 0 0 0 16.004 29.333C23.368 29.333 29.333 23.36 29.333 16S23.368 2.667 16.004 2.667Zm0 24.222a11.02 11.02 0 0 1-5.616-1.535l-.403-.239-4.203 1.102 1.122-4.098-.262-.418A11.005 11.005 0 0 1 4.91 16c0-6.118 4.977-11.095 11.095-11.095 6.116 0 11.093 4.977 11.093 11.095 0 6.118-4.977 11.089-11.094 11.089Zm6.085-8.308c-.333-.167-1.971-.973-2.276-1.084-.305-.111-.528-.167-.75.167-.222.333-.861 1.084-1.055 1.306-.195.222-.389.25-.722.083-.333-.167-1.407-.519-2.681-1.655-.991-.884-1.66-1.976-1.855-2.309-.194-.333-.021-.513.146-.68.15-.149.333-.389.5-.583.167-.195.222-.333.333-.556.111-.222.056-.417-.028-.583-.083-.167-.75-1.806-1.028-2.473-.271-.65-.546-.562-.75-.572a12.8 12.8 0 0 0-.639-.011c-.222 0-.583.083-.889.417-.305.333-1.167 1.14-1.167 2.779 0 1.639 1.195 3.223 1.361 3.445.167.222 2.351 3.59 5.696 5.034.795.343 1.417.548 1.901.701.799.254 1.526.218 2.101.132.641-.096 1.971-.806 2.249-1.584.278-.778.278-1.445.195-1.584-.083-.139-.306-.222-.639-.389Z" />
    </svg>
  );
}

export function FloatingWhatsApp() {
  return (
    <motion.a
      href="https://wa.me/918637200635"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.4 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-5 right-5 z-40 group flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-xl shadow-emerald-950/30"
    >
      {/* Expanding radar ping ring */}
      <span className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366] opacity-55 animate-ping" />
      <span className="pointer-events-none absolute -inset-1 rounded-full border-2 border-[#25D366]/40 animate-pulse" />
      <WhatsAppIcon className="relative z-10 w-7 h-7" />
    </motion.a>
  );
}
