import React from 'react'
import { ArrowRight, Star, Code, PenTool, Database ,ShieldCheck, UserCheck ,Mail ,Phone , Globe ,  MapPin, Clock, Globe2, Compass   } from 'lucide-react';



function Con(){
    return(
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-12 relative z-10">
        <div className="lg:w-1/2 text-center lg:text-left">
          <div className="inline-flex items-center space-x-2 bg-indigo-50 border border-indigo-100 rounded-full px-4 py-1.5 mb-6">
            <Star className="w-4 h-4 text-indigo-600 fill-indigo-600" />
            <span className="text-xs font-bold text-indigo-800 uppercase tracking-widest">Global Creative Studio</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-tight mb-6">
            Contact <span className="gradient-text">Nitya Sundaram</span> Production
          </h1>
          <p className="text-lg lg:text-xl text-slate-600 max-w-2xl mb-10 leading-relaxed">
            Where breakthrough technology meets world-class creativity. We bridge the gap between complex engineering and elegant business growth for visionary founders.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
            <a 
              href="#contact" 
              className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-xl shadow-indigo-200 flex items-center justify-center space-x-2 hover:bg-indigo-700 transition-all hover:-translate-y-1"
            >
              <span>Connect With Us</span>
              <ArrowRight className="w-5 h-5" />
            </a>
            <a 
              href="#services" 
              className="w-full sm:w-auto px-8 py-4 bg-white text-indigo-600 border-2 border-indigo-50 rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-indigo-50 transition-all"
            >
              <span>Our Services</span>
            </a>
          </div>
        </div>

        <div className="lg:w-1/2 relative">
          <div className="relative w-full aspect-square">
            {/* Abstract Creative-Tech Illustration */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-64 lg:w-96 lg:h-96 bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 rounded-[40px] rotate-12 animate-pulse"></div>
              <div className="absolute w-64 h-64 lg:w-96 lg:h-96 bg-gradient-to-bl from-pink-500/20 to-indigo-500/20 rounded-[40px] -rotate-12 animate-pulse animation-delay-2000"></div>
              
              {/* Floating Icons */}
              <div className="absolute top-1/4 -left-4 p-5 bg-white shadow-2xl rounded-2xl animate-bounce">
                <Code className="w-8 h-8 text-indigo-600" />
              </div>
              <div className="absolute bottom-1/4 -right-4 p-5 bg-white shadow-2xl rounded-2xl animate-bounce animation-delay-2000">
                <PenTool className="w-8 h-8 text-purple-600" />
              </div>
              <div className="absolute -top-4 right-1/4 p-5 bg-white shadow-2xl rounded-2xl animate-bounce animation-delay-4000">
                <Database className="w-8 h-8 text-pink-600" />
              </div>
              
              {/* Central Logo Symbol */}
              <div className="relative z-10 w-48 h-48 lg:w-64 lg:h-64 glass-card rounded-full flex items-center justify-center shadow-inner overflow-hidden border-2 border-white/50">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 animate-pulse"></div>
                <div className="relative text-7xl font-black text-indigo-600">NS</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    )
};


function Trust(){
    return(
        <div className="bg-white border-y border-slate-100 py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center space-x-5 lg:w-2/3">
            <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border-2 border-indigo-100 shadow-lg">
              <img 
                src="https://picsum.photos/seed/nitya/200/200" 
                alt="Nitya Sundaram" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <h3 className="font-bold text-lg text-slate-900">Nitya Sundaram</h3>
                <ShieldCheck className="w-4 h-4 text-blue-500" />
              </div>
              <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                Founder and creative-technology visionary behind our production and services team. 
                With a passion for digital craftsmanship, Nitya leads our efforts in building high-trust, 
                scalable tech solutions that define industry standards.
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-slate-900">100+</div>
              <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Projects Delivered</div>
            </div>
            <div className="w-px h-10 bg-slate-200"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-slate-900">15+</div>
              <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Global Awards</div>
            </div>
            <div className="w-px h-10 bg-slate-200"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-slate-900">100%</div>
              <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Client Trust</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    )
};


function Concard(){
    const CONTACT_CARDS = [
  {
    id: 'email',
    title: 'Email Us',
    value: 'hello@nityasundaram.com',
    sub: 'Business & Support inquiries',
    icon: <Mail className="w-6 h-6 text-indigo-600" />
  },
  {
    id: 'phone',
    title: 'Call Us',
    value: '+1 (555) 987-6543',
    sub: 'Mon-Fri, 9am - 6pm EST',
    icon: <Phone className="w-6 h-6 text-purple-600" />
  },
  {
    id: 'visit',
    title: 'Work Globally',
    value: 'NYC • LON • BLR',
    sub: 'Remote-first, client-focused',
    icon: <Globe className="w-6 h-6 text-pink-600" />
  }
];
    return(
        <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Direct Communication Channels</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Choose the most convenient way to reach out. Our global team ensures responses are prompt and personalized to your needs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CONTACT_CARDS.map((card) => (
            <div 
              key={card.id} 
              className="group bg-white p-10 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden"
            >
              {/* Decorative Circle */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-50 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
              
              <div className="relative z-10">
                <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{card.title}</h3>
                <p className="text-indigo-600 font-bold text-lg mb-1">{card.value}</p>
                <p className="text-slate-500 text-sm font-medium">{card.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    )
};


function Globalpre(){
    return(
            <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Abstract Background Design */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-purple-500/10 rounded-full blur-[100px]"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-extrabold mb-10">Global Presence</h2>
            
            <div className="space-y-10">
              <div className="flex items-start space-x-6 group">
                <div className="w-14 h-14 bg-indigo-500/20 rounded-2xl flex items-center justify-center group-hover:bg-indigo-500/40 transition-colors">
                  <MapPin className="w-7 h-7 text-indigo-400" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Business Address</h4>
                  <p className="text-slate-400 text-lg">
                    Level 15, Creative Tech Plaza<br />
                    100 Innovation Way, Hudson Yards<br />
                    New York, NY 10001
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="w-14 h-14 bg-purple-500/20 rounded-2xl flex items-center justify-center group-hover:bg-purple-500/40 transition-colors">
                  <Clock className="w-7 h-7 text-purple-400" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Working Hours</h4>
                  <p className="text-slate-400 text-lg">
                    Mon — Fri: 09:00 - 18:00 (EST)<br />
                    Sat — Sun: Priority Support Only
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="w-14 h-14 bg-pink-500/20 rounded-2xl flex items-center justify-center group-hover:bg-pink-500/40 transition-colors">
                  <Globe2 className="w-7 h-7 text-pink-400" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Global Support</h4>
                  <p className="text-slate-400 text-lg">
                    We manage projects across 5 continents.<br />
                    Remote-first operations, global mindset.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 w-full h-[450px] relative">
            <div className="absolute inset-0 bg-slate-800 rounded-[40px] overflow-hidden border border-slate-700 shadow-2xl">
              <div className="absolute inset-0 flex items-center justify-center text-slate-600 opacity-20">
                <Compass className="w-64 h-64" />
              </div>
              <img 
                src="https://picsum.photos/seed/map/800/600" 
                alt="Map Location" 
                className="w-full h-full object-cover grayscale opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
              
              {/* Location Marker Overlay */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-indigo-500 rounded-full animate-ping opacity-75"></div>
                  <div className="relative w-6 h-6 bg-indigo-500 rounded-full border-4 border-slate-900"></div>
                </div>
                <div className="mt-4 bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg border border-white/20 text-xs font-bold tracking-widest uppercase">
                  NSP HQ - New York
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    )
};



export { Con , Trust , Concard ,Globalpre } ;