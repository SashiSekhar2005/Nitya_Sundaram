import React from 'react';

import { ArrowDown ,Users , Zap ,Sparkles , Briefcase, Heart, Lightbulb, Clock, Layers, TrendingUp ,ArrowRight  } from 'lucide-react';
import { useState } from 'react';
import { Sparkle } from '@/Animation/Sparkles';
import { LayoutTextFlipDemo } from '@/Textanimation.jsx/Layout';
import { Helmet } from "react-helmet-async";
import Faqs from '@/Textanimation.jsx/Faqs'

export default function Hero() {

  const faqs = [
    {
      q: "Why should I join Nitya Sundaram Productions?",
      a: "Joining Nitya Sundaram Production means becoming part of a purpose-driven team where growth, creativity, and innovation thrive. We believe in nurturing talent, providing real-world experience, and empowering individuals to sharpen their skills through meaningful projects."
    },
    {
      q: "What kind of people are you looking for?",
      a: "We are looking for passionate, curious, and growth-driven individuals who believe in purpose-driven work. At Nitya Sundaram Production, we value people who are creative thinkers, problem solvers, and self-motivated learners.We appreciate team players who take ownership of their responsibilities, adapt to new challenges, and are eager to improve their skills continuously. Whether you are a designer, developer, writer, or strategist, if you are committed to excellence, innovation, and meaningful impact—you belong here."
    },
    {
      q: "Do you offer internships?",
      a: "Yes, we do. At Nitya Sundaram Productions, we offer internship opportunities for passionate learners who want real-world experience. Our internships are designed to help you develop practical skills, work on live projects, and learn from industry professionals."
    },
    {
      q: "Do you offer part-time and freelance opportunities?",
      a: "Yes, we do. At Nitya Sundaram Production, we welcome part-time professionals and freelancers who are passionate about their craft. We believe great ideas and talent can come from anywhere, and flexible collaboration helps us grow stronger.Whether you’re a designer, developer, writer, marketer, or strategist, we offer opportunities to work on meaningful projects, gain experience, and grow with our vision—while maintaining your flexibility. If you’re skilled, committed, and purpose-driven, we’d love to collaborate with you."
    },
    {
      q: "What is your work culture like??",
      a: "Our work culture is built on trust, creativity, and continuous growth. At Nitya Sundaram Production, we encourage open communication, respect diverse ideas, and empower every team member to take ownership of their work."
    },
    
  ];

    const ROLES_DATA = {
  DESIGN: {
    intro:
      "Design is the visual language of our soul. It translates abstract concepts into tangible emotional experiences.",
    roles: [
      {
        title: "Graphic Designer",
        description:
          "As a Graphic Designer at Nitya Sundaram Production, you will be responsible for creating visually compelling designs that define brand identities and enhance user experiences. You will work on UI/UX projects, logo creation, and complete brand systems that communicate purpose and professionalism. This role demands creativity, attention to detail, and a strong understanding of visual storytelling. You will collaborate closely with developers and strategists to ensure every design is functional, elegant, and impactful. Your work will shape how brands are perceived and experienced.",
      },
      
    ],
  },

  MANAGEMENT: {
    intro:
      "Management is the backbone of creativity. It provides the structure that allows art to flourish without chaos.",
    roles: [
      {
        title: "Business Manager",
        sub:"(UI/UX, Photoshop, Illustrator, Brand Logos)",
        description:
          "As a Business Manager, you will play a key leadership role in managing product workflows, HR operations, and strategic planning. You will oversee team coordination, performance tracking, and long-term business growth initiatives. This position requires strong decision-making skills, communication abilities, and a vision for scaling the organization. You will be responsible for setting future goals, optimizing internal processes, and ensuring smooth project execution. Your leadership will directly influence the company’s direction and success.",
      },
      
    ],
  },

  TECHNICAL: {
    intro:
      "Technology is the canvas of the modern age. We leverage code to build scalable, high-performance digital experiences.",
    roles: [
      {
        title: "Full Stack Developer",
        description:
          "As a Full Stack Developer, you will build, optimize, and maintain high-performance digital systems. You will work on both frontend and backend development, integrating APIs, databases, and cloud services. This role requires strong technical expertise, problem-solving ability, and a passion for innovation. You will collaborate with designers and strategists to transform concepts into functional platforms. Your work will power scalable, secure, and future-ready solutions.",
      },
      
    ],
  },

  MARKETING: {
    intro:
      "Marketing is how we connect our heart to the world. It is the strategic storytelling that builds community and drives growth.",
    roles: [
      {
        title: "Social Media Manager",
        description:
          "As a Social Media Manager, you will manage and grow our digital presence across platforms. You will plan content calendars, create campaigns, engage with communities, and analyze performance metrics. This role requires trend awareness, creative thinking, and strategic planning. You will help build strong brand relationships and drive meaningful engagement through consistent storytelling.",
      },
      {
        title: "Content Writer",
        description:
          "As a Content Writer, you will craft compelling stories that reflect our brand voice and values. You will create website content, marketing copy, blogs, and campaign material that engages audiences and builds trust. This role demands creativity, research skills, and an understanding of digital branding. Your words will shape how people connect with our vision and services.",
      },
      
    ],
  },
};

  const categories = Object.keys(ROLES_DATA);
const [activeCategory, setActiveCategory] = useState(categories[0]);
const activeData = ROLES_DATA[activeCategory];


  return (
    <>
    <Helmet>
          
                <title>JOIN US | NITYASUNDARAM PRODUCTIONS</title>
        
                <meta
                  name="description"
                  content="Nityasundaram Productions is a professional tech agency specializing in Fullstack apps, websites, Digital Marketing , UI/UX design, SEO optimization, and custom software solutions."
                />
                <meta
                  name="keywords"
                  content="Nityasundaram Productions, Nityasundaram , React development agency, tech agency India, web development company, SEO services, UI UX design, React apps, software development , Digital Marketing ,web development Bhubhaneswar  "
                />
                <meta name="author" content="Nityasundaram Productions" />
                <meta name="robots" content="index, follow"></meta>
              </Helmet>
    <Sparkle />
    
    <section className="relative  flex flex-col justify-center  px-6 lg:px-20 py-10 overflow-hidden">
      {/* Background Ambience */}
      <h1 className='text-xl md:text-3xl font-bold md:text-center'>Join Us</h1>
      <h1 className='font-semibold md:text-2xl md:text-center'>Build the Future with Us</h1>
     <p className="text-sm font-medium md:text-2xl text-slate-600  max-w-3xl mx-auto text-justify md:text-center">
         At Nitya Sundaram Production (NSP), we are always searching for smart, passionate, and skilled individuals who want to grow beyond limits. We believe true talent is not just about current skills—it’s about mindset, curiosity, and the hunger to evolve. While we are a growing organization, our vision is limitless. Every team member here gains hands-on experience, exposure to real-world projects, and opportunities to sharpen their expertise through modern tools and AI-powered workflows.
        </p>
        <p className="text-sm font-medium md:text-2xl text-slate-600  max-w-3xl mx-auto text-justify md:text-center">
         We don’t just hire for roles—we invest in people. If you are driven to improve, challenge yourself, and fulfill meaningful goals, you belong here.
        </p>
      

      <div className="absolute bottom-10 animate-bounce text-slate-500">
        
      </div>
    </section>


     <section className="py-24 bg-black">
      <div className="container mx-auto px-6 lg:px-16">
        
        {/* Join Section */}
        <div className="grid md:grid-cols-12 gap-12 items-center mb-32">
          <div className="md:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 text-gold-500 mb-2">
              <Sparkles size={20} />
              <span className="uppercase tracking-widest text-sm font-bold">Why Join Us</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
              Join the Vision
            </h2>
            <p className="text-lg text-slate-300 md:leading-loose text-justify">
              We are building something bigger than a company—we are building a legacy. At NSP, you become part of a purpose-driven journey where innovation meets impact. Your ideas matter. Your growth matters. Your contribution shapes the future.
            </p>
          </div>
          <div className="md:col-span-5 relative">
            <div className="aspect-[3/4] rounded-sm overflow-hidden border border-white/10 shadow-2xl shadow-gold-900/10">
              <img 
                src="https://plus.unsplash.com/premium_photo-1661573729122-6619f62ef0ea?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzN8fGNvcnBvcmF0ZSUyMG9mZmljZXxlbnwwfDB8MHx8fDA%3D" 
                alt="Creative Collaboration" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-gold-600 p-6 shadow-lg hidden md:block">
              <p className="text-black font-bold text-xl font-serif">"Build Something<br/>Meaningful."</p>
            </div>
          </div>
        </div>

        {/* Life Section */}
        <div className="grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5 order-2 md:order-1 relative">
             <div className="aspect-video rounded-sm overflow-hidden border border-white/10 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGNvcnBvcmF0ZSUyMG9mZmljZXxlbnwwfDB8MHx8fDA%3D" 
                alt="Team Brainstorming" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
             <div className="absolute -top-6 -right-6 bg-slate-800 p-4 border border-white/10 shadow-lg hidden md:block">
               <div className="flex space-x-4 text-gold-500">
                 <Users size={24} />
                 <Zap size={24} />
               </div>
            </div>
          </div>
          <div className="md:col-span-7 order-1 md:order-2 space-y-6">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
              Life at NSP
            </h2>
             <p className="text-lg text-slate-300 md:leading-loose text-justify">
              We currently operate virtually, but our work culture is deeply connected. Collaboration, respect, creativity, and freedom define how we work. Distance never limits innovation here. We celebrate ideas, encourage ownership, and support each other’s growth every day.
            </p>
          </div>
        </div>

      </div>
    </section>




    <section className="py-24 text-black relative overflow-hidden">
      {/* Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-600/5 rounded-full blur-3xl -z-10"></div>
      
      <div className="container mx-auto px-6 lg:px-16">
        
        {/* Culture */}
        <div className="w-full mx-auto text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-serif font-bold  mb-8">
            Our Work Culture
          </h2>
           <div className='flex flex-col md:flex-row gap-5'>
            <p className="md:w-6/10 text-xs md:text-xl text-left text-black leading-relaxed font-medium">
            At Nitya Sundaram Production, our work culture is built on trust, creativity, and collaboration. We encourage open communication, respect diverse perspectives, and celebrate innovative thinking. Every team member is empowered to take ownership of their work while continuously learning and growing. Even as a virtual team, we stay closely connected through shared goals, regular collaboration, and a strong sense of purpose. We believe a positive culture fuels great ideas, and great ideas create extraordinary results.
          </p>
          <ul className="text-left text-[15px] font-bold justify-center md:text-2xl ">
              <li className='py-1'>✅Open and honest communication</li>
              <li className='py-1'>✅Creative freedom to explore ideas</li>
              <li className='py-1'>✅Continuous learning & mentorship</li>
              <li className='py-1'>✅Respect for every individual</li>
              <li className='py-1'>✅Performance-driven environment</li>
              <li className='py-1'>✅Purpose-first mindset</li>
              <li className='py-1'>✅Growth-oriented leadership</li>
            </ul>
           </div>
        </div>

        {/* Skills Wrapper */}
        <div className="gap-16 items-start">
          <div>
            <h2 className="text-3xl font-serif font-bold  mb-6 border-l-4 border-gold-500 pl-4">
              Skills We Value
            </h2>
            <div className='flex flex-col md:flex-row gap-5'>
            <p className="md:w-6/10 text-xs md:text-xl text-left text-black leading-relaxed font-medium">
            We value skills that go beyond technical ability. Creative thinking, problem-solving, adaptability, and accountability define our team. We look for individuals who are curious, driven, and eager to improve. Whether creative or technical, we admire those who take initiative, embrace challenges, and contribute with passion. At NSP, growth mindset matters more than perfection—we invest in people who are ready to evolve and build meaningful impact.
          </p>
          <ul className="text-left text-[15px] font-bold justify-center md:text-2xl ">
              <li>✅Creative and strategic thinking</li>
              <li>✅Strong problem-solving ability</li>
              <li>✅Technical expertise</li>
              <li>✅Adaptability to new tools & trends</li>
              <li>✅Ownership and responsibility</li>
              <li>✅Collaboration & teamwork</li>
              <li>✅Passion for learning</li>
            </ul>
           </div>
          </div>

          
        </div>

      </div>
    </section>


    <section className="py-24 bg-black">
      <div className="container mx-auto px-6 lg:px-16">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-gold-500 font-bold tracking-[0.2em] text-sm uppercase mb-4">
            Current Openings
          </h2>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">
            Requirements & Roles
          </h2>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              role="tab"
              aria-selected={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 text-sm font-bold uppercase tracking-wider border transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gold-500  text-white border-gold-500 shadow-lg shadow-gold-500/20'
                  : 'bg-transparent text-slate-400 border-slate-700 hover:border-gold-500/50 hover:text-gold-500'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="max-w-5xl mx-auto bg-slate-950 p-2 md:p-12 border border-white/5 rounded-sm shadow-2xl min-h-[500px]">
          <div className="mb-10 text-center md:text-left">
            <h3 className="text-3xl font-serif text-white mb-4">
              {activeCategory} Roles
            </h3>
            <p className="text-slate-400 italic font-light text-lg">
              {activeData.intro}
            </p>
          </div>

          <div className="grid gap-6">
            {activeData.roles.length === 0 ? (
              <p className="text-slate-400 italic">
                No roles currently open.
              </p>
            ) : (
              activeData.roles.map((role) => (
                <div
                  key={role.title}
                  className="group p-6 border-b border-white/5 hover:border-gold-500/30 hover:bg-white/5 transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <h4 className="text-xl font-bold text-slate-100 group-hover:text-gold-400 transition-colors">
                        {role.title}
                      </h4>
                      <p className="text-white mt-2 text-sm md:text-base leading-relaxed max-w-2xl">
                        {role.description}
                      </p>
                    </div>

                    
                  </div>

                </div>
              ))
            )}
             
          </div>
        </div>
      </div>
    </section>
    <a
                      href="https://docs.google.com/forms/d/1Vc48Cf0ipKTgNH-Bja5qsFKb2DR5C195VrToF31bEAc/edit#responses"
                      className=" text-white bg-black  justify-center  flex items-center text-gold-500 text-lg md:textxl font-bold "
                    >
                      If you’re interested, click here.<ArrowRight size={16} className="ml-2" /></a>
    <Faqs faqs={faqs} />
    </>
  );
};

function SkillCard ({ icon, title }) {
  return(
     <div className="flex flex-col items-center justify-center p-6 bg-white/5 border border-white/10 rounded-sm hover:bg-gold-500/10 hover:border-gold-500/50 transition-all duration-300 group">
    <div className="text-gold-500 mb-3 group-hover:scale-110 transition-transform duration-300">{icon}</div>
    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">{title}</h3>
  </div>
  )  
};
