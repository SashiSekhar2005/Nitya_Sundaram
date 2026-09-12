import React from "react";
import { Meteors } from "@/components/ui/meteors";
import { Description } from "@radix-ui/react-dialog";
import { Link } from "react-router";


export function Meteorcard() {

    const data=[
        {
            title:"Artificial Intelligence & Machine Learning",
            description:"We harness the power of AI and ML to turn data into intelligence. From automation to predictive analytics, we build smart systems that learn, adapt, and optimize your operations. Our AI solutions help you make faster decisions, improve efficiency, and unlock new growth opportunities—transforming your vision into intelligent reality.",
            link:"/services/ai&ml",
    },
    {
            title:"Website Development",
            description:"We craft high-performance websites and platforms that are visually striking, fast, and scalable. Every build is user-focused, secure, and designed to convert visitors into loyal customers. Your digital presence becomes a powerful business asset.",
            link:"/services/websitedevelopment",
    },
    {
            title:"App Development",
            description:"We design intuitive mobile applications that deliver seamless experiences across devices. From concept to launch, we create apps that engage users, solve real problems, and drive long-term growth.",
            link:"/services/appdevelopment",
    },
    
    {
            title:"Software Development",
            description:"Custom-built software tailored to your business needs. We develop secure, scalable, and future-ready systems that streamline workflows, increase productivity, and support your expansion.",
            link:"/services/softwaredevelpoment",
    },
   
     {
            title:"Digital Marketing",
            description:"We create data-driven strategies that elevate your brand, increase visibility, and generate qualified leads. Through SEO, paid campaigns, and performance tracking, we turn attention into conversions.From logos to visual systems, we build brands that stand out, connect emotionally, and leave a lasting impression.",
            link:"/services/digitalmarketing",
    },
    {
            title:"Cloud Setup & Hosting",
            description:"We design secure, reliable cloud infrastructures that scale with your business. From migration to optimization, we ensure high performance, uptime, and data protection.",
            link:"/services/cloud&webhosting",
    },
   
     
    
]
  return (
    <>
    <h1 className="text-center text-3xl md:text-5xl py-2 py-5 font-bold ">Our Services</h1>
    <div className="grid md:grid-cols-2 mx-3 md:mx-5 gap-2 md:gap-5 items-center justify-items-center">
      
        {data.map((item,idx)=>(
            <div className="relative w-full h-full  ">
        <div
          className="absolute inset-0 h-full w-full scale-[0.80] transform rounded-full bg-red-500 bg-gradient-to-r " />
        <div
          className="relative flex h-full flex-col items-start justify-end overflow-hidden rounded-2xl border border-gray-800 bg-black px-4 py-8 shadow-xl">
          <div
            className="mb-4 flex h-5 w-5 items-center justify-center rounded-full border border-gray-500">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="h-2 w-2 text-gray-300">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 4.5l15 15m0 0V8.25m0 11.25H8.25" />
            </svg>
          </div>

          <h1 className="relative z-40 mb-4 text-xl font-bold text-white">
            {item.title}
          </h1>

          <p className="relative z-40 mb-4 text-base font-normal text-white">
            {item.description}
          </p>

          <Link to={item.link} className="rounded-lg border hover:bg-white hover:text-black border-gray-500 px-4 py-1 text-gray-300">
            Explore
          </Link>

          {/* Meaty part - Meteor effect */}
          <Meteors number={40} />
        </div>
      </div>
    
        ))}
     
    </div>
    </>
    
  );
}
