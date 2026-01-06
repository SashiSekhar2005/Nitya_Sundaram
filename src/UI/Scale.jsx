
import React from 'react';
import { Link } from 'react-router';


const Sca = () => {
    const INDUSTRIES =[
        {
            title:"STARTUPS",
            link:"/industries/startups",
        },
         {
            title:"E-COMMERCE & RETAIL",
            link:"/industries/startups",
        }, {
            title:"EDUCATION & ED-TECH",
            link:"/industries/startups",
        }, {
            title:"MANUFACTURING",
            link:"/industries/startups",
        }, {
            title:"HEALTHCARE & MED TECH",
            link:"/industries/startups",
        }, {
            title:"FINTECH & BANKING",
            link:"/industries/startups",
        }, {
            title:"LOGISTICS & SUPPLY CHAIN",
            link:"/industries/startups",
        }, {
            title:"REAL STATE",
            link:"/industries/startups",
        }, {
            title:"MEDIA & ENTERTAINMENT",
            link:"/industries/startups",
        }, {
            title:"TRAVEL & TOURISM",
            link:"/industries/startups",
        }
    ]
  return (
    <section className="py-24 border-y border-gray-100 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="text-2xl font-serif text-gray-900 italic">"Every Industry. Every Scale. Every Vision."</h3>
        </div>
        
        <div className="flex flex-wrap justify-center gap-4">
          {INDUSTRIES.map((industry) => (
            <Link to={industry.link}
              key={industry}
              className="px-6 py-3 bg-black text-white text-xl border border-gray-100 hover:bg-white hover:border-gray-900 hover:text-gray-900 transition-all cursor-default"
            >
              {industry.title}
            </Link>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-gray-400 text-sm lg:text-2xl font-light uppercase tracking-widest">If your industry exists — we build for it.</p>
        </div>
      </div>
    </section>
  );
};

export default Sca;
