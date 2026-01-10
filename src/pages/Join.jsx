import React from 'react';

import { ArrowDown ,Users , Zap ,Sparkles , Briefcase, Heart, Lightbulb, Clock, Layers, TrendingUp ,ArrowRight  } from 'lucide-react';
import { useState } from 'react';

export default function Hero() {

    const ROLES_DATA = {
  DESIGN: {
    intro:
      "Design is the visual language of our soul. It translates abstract concepts into tangible emotional experiences.",
    roles: [
      {
        title: "Graphic Designer",
        description:
          "Craft compelling visual narratives for digital and print media, ensuring brand consistency across all touchpoints.",
      },
      {
        title: "Motion Graphics Designer",
        description:
          "Bring static elements to life using high-end animation techniques to enhance storytelling in video productions.",
      },
      {
        title: "UI/UX Designer",
        description:
          "Design intuitive, user-centric interfaces for our digital platforms, focusing on seamless journeys and aesthetic brilliance.",
      },
      {
        title: "Video Editor",
        description:
          "Assemble raw footage into cinematic masterpieces, mastering pacing, color grading, and sound design integration.",
      },
      {
        title: "Cinematography Assistant",
        description:
          "Support the Director of Photography in lighting, camera operation, and set composition to capture the perfect shot.",
      },
      {
        title: "Visual Branding Designer",
        description:
          "Develop comprehensive identity systems, from logos to typography, that define the visual essence of our projects.",
      },
    ],
  },

  MANAGEMENT: {
    intro:
      "Management is the backbone of creativity. It provides the structure that allows art to flourish without chaos.",
    roles: [
      {
        title: "Project Manager",
        description:
          "Oversee project lifecycles from conception to delivery, managing timelines, resources, and stakeholder expectations with precision.",
      },
      {
        title: "Production Coordinator",
        description:
          "Handle the logistical heartbeat of shoots and projects, ensuring equipment, crew, and schedules align perfectly.",
      },
      {
        title: "Operations Manager",
        description:
          "Optimize internal workflows, streamline processes, and ensure the company runs like a well-oiled machine.",
      },
      {
        title: "Talent & Artist Manager",
        description:
          "Scout, onboard, and nurture creative talent, acting as the bridge between artists and production requirements.",
      },
      {
        title: "Client Relationship Manager",
        description:
          "Build and maintain long-term partnerships with clients, ensuring their vision is understood and exceeded.",
      },
    ],
  },

  TECHNICAL: {
    intro:
      "Technology is the canvas of the modern age. We leverage code to build scalable, high-performance digital experiences.",
    roles: [
      {
        title: "Frontend Developer",
        description:
          "Build responsive, high-fidelity web interfaces using React and Tailwind CSS, focusing on performance and micro-interactions.",
      },
      {
        title: "Backend Developer",
        description:
          "Architect robust server-side logic, API integrations, and database management systems to power our applications.",
      },
      {
        title: "Full Stack Developer",
        description:
          "Bridge the gap between client-side beauty and server-side stability, maintaining the holistic health of our digital products.",
      },
      {
        title: "Media & Broadcast Technician",
        description:
          "Manage live stream setups, encoding hardware, and broadcast workflows for real-time production excellence.",
      },
      {
        title: "Website & Platform Maintainer",
        description:
          "Ensure zero downtime, regular updates, and security compliance across all digital properties.",
      },
    ],
  },

  MARKETING: {
    intro:
      "Marketing is how we connect our heart to the world. It is the strategic storytelling that builds community and drives growth.",
    roles: [
      {
        title: "Digital Marketing Executive",
        description:
          "Execute data-driven campaigns across digital channels to increase brand awareness and conversion.",
      },
      {
        title: "Social Media Manager",
        description:
          "Curate and manage our social presence, fostering a vibrant community and engaging directly with our audience.",
      },
      {
        title: "Content Strategist",
        description:
          "Plan and oversee the content calendar, ensuring every piece of content aligns with our long-term narrative goals.",
      },
      {
        title: "Brand & PR Executive",
        description:
          "Manage public image, press relations, and strategic partnerships to elevate the company's industry standing.",
      },
      {
        title: "Growth & Performance Marketer",
        description:
          "Analyze metrics, optimize funnels, and implement growth hacking strategies to scale the user base.",
      },
    ],
  },
};

  const categories = Object.keys(ROLES_DATA);
const [activeCategory, setActiveCategory] = useState(categories[0]);
const activeData = ROLES_DATA[activeCategory];


  return (
    <>
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center px-6 lg:px-20 py-20 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-800/30 via-slate-950 to-slate-950 -z-10"></div>
      
      <div className="max-w-4xl text-center space-y-8 animate-fade-in-up">
        <h2 className="text-gold-500 font-bold tracking-[0.2em] text-sm uppercase mb-4">
          Established 2024
        </h2>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-Black leading-tight">
          Nitya Sundaram Production
        </h1>
        <p className="text-2xl md:text-3xl font-light text-slate-300 tracking-wide font-serif italic">
          Where Vision Meets Discipline
        </p>
        
        <div className="w-24 h-1 bg-gold-600 mx-auto my-8"></div>
        
        <p className="text-lg md:text-xl text-slate-400 leading-relaxed max-w-3xl mx-auto text-justify md:text-center">
          Nitya Sundaram is not merely a name; it is a philosophy of creation built on the relentless pursuit of excellence. Founded by Nitya Sundaram, this production house stands as a testament to the power of a disciplined creative mindset. Nitya envisions a world where storytelling transcends the medium, where every frame, every line of code, and every strategic decision is infused with deep intentionality. His passion for production is rooted in an unwavering commitment to originality—rejecting the mundane to craft experiences that linger in the psyche. This is a space for the visionary, the architect of dreams who understands that true innovation is born from the marriage of unbridled imagination and rigorous structural growth. Here, we do not just produce content we engineer legacies.
        </p>
      </div>

      <div className="absolute bottom-10 animate-bounce text-slate-500">
        <ArrowDown size={32} />
      </div>
    </section>


     <section className="py-24 bg-slate-900/50">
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
            <p className="text-lg text-slate-300 leading-loose text-justify">
              Stepping into Nitya Sundaram Production is more than accepting a job offer; it is an invitation to join a movement that challenges the status quo. We are building a sanctuary for those who refuse to settle for mediocrity. Whether you are a beginner with raw talent or a seasoned professional seeking a new horizon, this is your platform for exponential growth. You will be exposed to the intricate realities of high-end production, cutting-edge branding, and next-generation technology. We offer a community-driven environment where your contribution shapes the future. Together, we are building something meaningful—a collective masterpiece where your personal ambition fuels our shared success.
            </p>
          </div>
          <div className="md:col-span-5 relative">
            <div className="aspect-[3/4] rounded-sm overflow-hidden border border-white/10 shadow-2xl shadow-gold-900/10">
              <img 
                src="https://picsum.photos/600/800?grayscale&blur=1" 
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
                src="https://picsum.photos/800/450?grayscale" 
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
             <p className="text-lg text-slate-300 leading-loose text-justify">
              Daily life at Nitya Sundaram Production is a vibrant tapestry of energy, collaboration, and relentless curiosity. Our days often begin with creative brainstorming sessions where hierarchy dissolves, and the best idea wins. We believe in a 'learning-by-doing' culture; you won't just watch from the sidelines—you will get your hands dirty with real-world projects from day one. Departments intersect fluidly; a developer might sit with a cinematographer to understand light, and a marketer might brainstorm with a UI designer on user psychology. We foster an atmosphere of freedom to experiment, backed by supportive leadership that acts as mentorship. It is warm, youthful, energetic, and unapologetically professional.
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
        <div className="max-w-4xl mx-auto text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-serif font-bold  mb-8">
            Our Work Culture
          </h2>
           <p className="text-lg md:text-xl text-slate-400 leading-relaxed font-light">
            Our culture is the bedrock of our success. We prioritize open communication and radical transparency, ensuring that every team member feels heard and valued. We hold a deep respect for creativity and individuality, yet we understand that true art requires the scaffolding of discipline. Deadlines are sacred, and accountability is our currency. We champion an inclusive mindset where equal opportunity is not just a policy but a practice. We maintain a delicate balance between the chaotic spark of creativity and the polished execution of professionalism. At Nitya Sundaram Production, feedback is a gift, and continuous improvement is our daily ritual."
          </p>
        </div>

        {/* Skills Wrapper */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-3xl font-serif font-bold  mb-6 border-l-4 border-gold-500 pl-4">
              Skills We Value
            </h2>
            <p className="text-lg text-slate-300 leading-loose text-justify">
              We look beyond the resume to the core of the creator. We value creative thinking and originality—the ability to see what others miss. Strong communication skills are non-negotiable, as they are the bridge between an idea and its execution. We seek individuals with an insatiable technical curiosity and a profound learning mindset; the industry evolves, and so must you. Time management and responsibility are the hallmarks of our team; we trust you to own your craft. In our fast-paced environment, adaptability is your greatest asset. Above all, we value team collaboration and leadership potential—we are looking for future leaders who lift others as they climb."
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <SkillCard icon={<Lightbulb size={32} />} title="Originality" />
            <SkillCard icon={<Briefcase size={32} />} title="Professionalism" />
            <SkillCard icon={<Layers size={32} />} title="Tech Curiosity" />
            <SkillCard icon={<Clock size={32} />} title="Responsibility" />
            <SkillCard icon={<Heart size={32} />} title="Passion" />
            <SkillCard icon={<TrendingUp size={32} />} title="Growth" />
          </div>
        </div>

      </div>
    </section>


    <section className="py-24 bg-slate-900">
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
                  ? 'bg-gold-500 text-slate-950 border-gold-500 shadow-lg shadow-gold-500/20'
                  : 'bg-transparent text-slate-400 border-slate-700 hover:border-gold-500/50 hover:text-gold-500'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="max-w-5xl mx-auto bg-slate-950 p-8 md:p-12 border border-white/5 rounded-sm shadow-2xl min-h-[500px]">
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
                      <p className="text-slate-400 mt-2 text-sm md:text-base leading-relaxed max-w-2xl">
                        {role.description}
                      </p>
                    </div>

                    <a
                      href="#apply"
                      className="opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity flex items-center text-gold-500 text-sm font-bold uppercase tracking-wider whitespace-nowrap"
                    >
                      Apply <ArrowRight size={16} className="ml-2" />
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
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
