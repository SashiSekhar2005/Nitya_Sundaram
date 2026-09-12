"use client";
import { MaskContainer } from "@/components/ui/svg-mask-effect";

export function SVGMask() {
  return (
    <div
      className="flex h-[20rem] w-full items-center justify-center overflow-hidden bg-black">
      <MaskContainer
        revealText={
          <p
            className="mx-auto  text-center md:text-4xl font-bold dark:text-slate-800 text-white">
            We’ve created a collaborative platform where everyone can build their vision with us. From product improvement to idea exchange, we work closely with our partners to transform concepts into meaningful experiences.
          </p>
        }
        className="h-[40rem]  rounded-md border text-white dark:text-black">
        we don’t just deliver services—we build{" "}
        <span className="text-red-600">relationships.</span> Every collaboration is designed to inspire progress and 
        <span className="text-pink-600"> deliver real value.</span>.
      </MaskContainer>
    </div>
  );
}
