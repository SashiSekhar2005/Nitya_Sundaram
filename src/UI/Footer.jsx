import React from 'react';
import { Film, Sparkles, Mail, Phone, MapPin, Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';

import { Link } from 'react-router';

export default function Footer() {
  const footerLinks = {
    about: {
      title: "About",
      content: "Nitya Sundaram Production crafts innovative digital solutions that captivate audiences. We blend artistry with cutting-edge technology to bring your vision to life through compelling visual storytelling and strategic growth."
    },
    quickLinks: {
      title: "Quick Links",
      links: [
        { title: "Home", link: "/" },
        { title: "About", link: "/about" },
        { title: "Services", link: "/services" },
        { title: "Industries", link: "/industries" },
        { title: "Roadmap", link: "/roadmap" },
        { title: "Join Us", link: "/joinus" },
        { title: "Contact", link: "/contact" }
      ]
    },
    services: {
      title: "Services",
      links: [
        { title: "AI & ML", link: "/services/ai&ml" },
        { title: "Website Development", link: "/services/websitedevelopment" },
        { title: "Software Development", link: "/services/softwaredevelpoment" },
        { title: "APP Development", link: "/services/appdevelopment" },
        { title: "Digital Marketing", link: "/services/digitalmarketing" },
        { title: "Cloud & DevOps", link: "/services/cloud&webhosting" },
        
      ]
    },
    industries: {
      title: "Industries",
      links: [
        { title: "Startups & SaaS", link: "/industries" },
        { title: "E-Commerce & Retail", link: "/industries" },
        { title: "Education & Ed-Tech", link: "/industries" },
        { title: "Manufacturing", link: "/industries" },
        { title: "Healthcare & Med Tech", link: "/industries" },
        { title: "Fintech & Banking", link: "/industries" },
        { title: "Logistics & Supply Chain", link: "/industries" },
        { title: "Real Estate", link: "/industries" },
        { title: "Media & Entertainment", link: "/industries" },
        { title: "Travel & Tourism", link: "/industries" }
      ]
    }
  };

  return (
    <div className=" bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50 flex items-end">
      <footer className="w-full bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden opacity-20">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.7s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-60 h-60 bg-blue-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 lg:py-20">
          {/* Brand Section */}
          <div className="mb-16 text-center">
            <div className="inline-flex items-center gap-3 mb-4">
              
              <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                Nitya Sundaram Productions
              </h2>
            </div>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Crafting Visual Stories That Inspire
            </p>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* About Section */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-6">
                {footerLinks.about.title}
              </h3>
              <p className="text-slate-300 leading-relaxed text-sm">
                {footerLinks.about.content}
              </p>
              <div className="flex gap-4 pt-4 hidden">
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-6">
                {footerLinks.quickLinks.title}
              </h3>
              <ul className="space-y-3">
                {footerLinks.quickLinks.links.map((item,idx) => (
                  <li key={idx} >
                    <Link to={item.link} className="text-slate-300 hover:text-pink-400 transition-colors duration-300 text-sm flex items-center gap-2 group">
                      <span className="w-0 h-0.5 bg-pink-400 group-hover:w-4 transition-all duration-300"></span>
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-6">
                {footerLinks.services.title}
              </h3>
              <ul className="space-y-3">
                {footerLinks.services.links.map((item, index) => (
                  <li key={index}>
                    <Link to={item.link} className="text-slate-300 hover:text-pink-400 transition-colors duration-300 text-sm flex items-center gap-2 group">
                      <span className="w-0 h-0.5 bg-pink-400 group-hover:w-4 transition-all duration-300"></span>
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Industries */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-6">
                {footerLinks.industries.title}
              </h3>
              <ul className="space-y-3">
                {footerLinks.industries.links.map((item, index) => (
                  <li key={index}>
                    <Link to={item.link} className="text-slate-300 hover:text-pink-400 transition-colors duration-300 text-sm flex items-center gap-2 group">
                      <span className="w-0 h-0.5 bg-pink-400 group-hover:w-4 transition-all duration-300"></span>
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Bar */}
          <div className="mb-12 p-6 rounded-2xl bg-slate-800/50 backdrop-blur-sm border border-slate-700/50">
            <div className="flex flex-wrap justify-center gap-8 text-sm">
              <a href="mailto:info@nityasundaramproduction.com" className="flex items-center gap-2 text-slate-300 hover:text-pink-400 transition-colors duration-300">
                <Mail className="w-4 h-4" />
                <span>info@nityasundaramproduction.com</span>
              </a>
              <a href="tel:+918637200635" className="flex items-center gap-2 text-slate-300 hover:text-pink-400 transition-colors duration-300">
                <Phone className="w-4 h-4" />
                <span>+91 8637200635</span>
              </a>
              <div className="flex items-center gap-2 text-slate-300">
                <MapPin className="w-4 h-4" />
                <span>Bhubaneswar , India</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <MapPin className="w-4 h-4" />
                <span>Balasore , India</span>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-slate-800">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-slate-400 md:text-lg text-xs ">
                © 2026 Nityasundaram Productions. All rights reserved.
              </p>
              <div className="flex gap-6 text-sm">
                <a  className="text-slate-400 hover:text-pink-400 transition-colors duration-300">Privacy Policy</a>
                <a  className="text-slate-400 hover:text-pink-400 transition-colors duration-300">Terms of Service</a>
                <a  className="text-slate-400 hover:text-pink-400 transition-colors duration-300">Cookies</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}