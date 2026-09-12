import React from 'react'
import { Users, Layers, Zap, Headphones } from 'lucide-react';

function Serviceelement() {
    const features = [
  {
    icon: <Users className="w-6 h-6 text-indigo-600" />,
    title: "Client-First Approach",
    description: "Your vision is our priority. We work as an extension of your team."
  },
  {
    icon: <Layers className="w-6 h-6 text-indigo-600" />,
    title: "Scalable Architecture",
    description: "Systems designed to grow seamlessly as your user base expands."
  },
  {
    icon: <Zap className="w-6 h-6 text-indigo-600" />,
    title: "Modern Tech Stack",
    description: "Utilizing the latest frameworks and tools for peak performance."
  },
  {
    icon: <Headphones className="w-6 h-6 text-indigo-600" />,
    title: "Long-Term Support",
    description: "We stick around long after launch to ensure continued success."
  }
];
  return (
    <>
    <section className="py-6 bg-black  ">
      <div className="container mx-auto px-1 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-white p-4 md:p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="md:text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-500 leading-relaxed text-xs md:text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  )
}



function Meteocardlayout(){
  return(
    <div>
      
    </div>
  )
};

export default Serviceelement