"use client";
import { TypewriterEffectSmooth } from "@/components/ui/typewriter-effect";
import { Link } from "react-router";

export function Typewriter() {
  const words = [
    {
      text: "Build",
    },
    {
      text: "awesome",
    },
    {
      text: "apps",
    },
    {
      text: "with",
    },
    {
      text: "Niyasundaram Production.",
      className: "text-blue-500 dark:text-blue-500",
    },
  ];
  return (
    <div className="flex flex-col items-center justify-center h-[20rem] md:h-[40rem]  ">
      <p className="text-neutral-600 dark:text-neutral-200 text-xs md:text-xl sm:text-base  ">
        The road to execution starts from here
      </p>
      <TypewriterEffectSmooth words={words} />
      <div
        className="flex flex-col md:flex-row space-y-4 md:space-y-0 space-x-0 md:space-x-4">
        <Link to="/industries"
          className="w-40 py-4  rounded-xl  text-center hover:text-black hover:bg-white   bg-black border dark:border-white  text-white text-sm">
          Industries
        </Link>
        <Link to="/contact"
          className="w-40 py-4 rounded-xl hover:text-white hover:bg-black text-center bg-white text-black border border-black  text-sm">
          Contact
        </Link>
      </div>
    </div>
  );
}
