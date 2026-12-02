import React from "react";
import { Link } from "react-router";
import { MacbookScroll } from "@/components/ui/macbook-scroll";

export function Macbook() {
  return (
    <div className="w-full overflow-hidden bg-white dark:bg-[#0B0B0F]">
      <MacbookScroll
        title={
          <span>
            Engineered for Speed, Scale &amp; Precision. <br /> Nitya Sundaram Productions.
          </span>
        }
        badge={
          <Link to="/services" aria-label="Explore Services">
            <img
              src="/TechIMG/Realistic Nature Logo_result2.webp"
              alt="Nitya Sundaram Productions"
              className="h-10 w-10 rounded-full bg-white p-0.5 object-contain shadow-md -rotate-12 transform"
            />
          </Link>
        }
        src="/TechIMG/Dashbord_result1.webp"
        showGradient={false}
      />
    </div>
  );
}
