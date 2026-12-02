import React from 'react';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/@21.2933127,86.6873629,38a,75y,330.04h,91.17t/data=!3m7!1e1!3m5!1smSUdYdOe2X91mnV_2Qea5Q!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-1.1702891748346076%26panoid%3DmSUdYdOe2X91mnV_2Qea5Q%26yaw%3D330.0374240120974!7i13312!8i6656?entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D';

export default function Footer() {
  const footerLinks = {
    quickLinks: {
      title: "Quick Links",
      links: [
        { title: "Home", link: "/" },
        { title: "Work", link: "/work" },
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
        { title: "App Development", link: "/services/appdevelopment" },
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
    <footer className="w-full bg-[#06060b] text-slate-300 border-t border-white/10 relative overflow-hidden">
      {/* Subtle top glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(168,85,247,0.12),transparent_70%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-8 sm:pt-14 lg:pt-16 lg:pb-10">
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8">
          {/* Brand & Direct Contact */}
          <div className="lg:col-span-4 space-y-5 lg:pr-6">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <img
                src="/TechIMG/Realistic Nature Logo_result2.webp"
                alt="Nitya Sundaram Productions"
                loading="lazy"
                className="h-11 w-11 sm:h-12 sm:w-12 rounded-xl bg-white p-1 object-contain shadow-sm shrink-0 transition-transform duration-200 group-hover:scale-105"
              />
              <div>
                <h2 className="text-base sm:text-lg font-bold tracking-tight text-white group-hover:text-purple-300 transition-colors">
                  Nitya Sundaram Productions
                </h2>
                <p className="text-xs font-medium text-slate-400">
                  Crafting Visual Stories That Inspire
                </p>
              </div>
            </Link>

            <div className="space-y-3 text-[13px] sm:text-sm">
              <a
                href="mailto:info@nityasundaramproduction.com"
                className="group flex items-center gap-3 text-slate-400 hover:text-purple-300 transition-colors duration-200 min-w-0"
              >
                <Mail className="w-4 h-4 shrink-0 text-purple-400/80 group-hover:text-purple-300 transition-colors" />
                <span className="break-all sm:truncate">info@nityasundaramproduction.com</span>
              </a>

              <a
                href="tel:+918637200635"
                className="group flex items-center gap-3 text-slate-400 hover:text-purple-300 transition-colors duration-200"
              >
                <Phone className="w-4 h-4 shrink-0 text-purple-400/80 group-hover:text-purple-300 transition-colors" />
                <span>+91 8637200635</span>
              </a>

              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-slate-400 hover:text-purple-300 transition-colors duration-200"
              >
                <MapPin className="w-4 h-4 shrink-0 text-purple-400/80 group-hover:text-purple-300 transition-colors" />
                <span>Above Axis Bank, Soro, Balasore</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </div>

            <Link
              to="/contact"
              className="group inline-flex w-full sm:w-fit items-center justify-center gap-2 rounded-full bg-white/5 border border-white/15 px-5 py-2.5 sm:py-2 text-xs font-semibold tracking-wide text-white hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:border-transparent transition-all duration-200"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Quick Links & Services: side-by-side 2-column grid on mobile/tablet */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-6 sm:gap-8 pt-6 border-t border-white/10 lg:pt-0 lg:border-t-0">
            {/* Quick Links */}
            <div className="space-y-3.5 sm:space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-white/90">
                {footerLinks.quickLinks.title}
              </h3>
              <ul className="space-y-2.5">
                {footerLinks.quickLinks.links.map((item, idx) => (
                  <li key={idx}>
                    <Link
                      to={item.link}
                      className="group inline-flex items-center gap-0 hover:gap-2 text-[13px] sm:text-sm text-slate-400 hover:text-purple-300 transition-all duration-200"
                    >
                      <span className="w-0 h-0.5 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-2.5 transition-all duration-200" />
                      <span>{item.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="space-y-3.5 sm:space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-white/90">
                {footerLinks.services.title}
              </h3>
              <ul className="space-y-2.5">
                {footerLinks.services.links.map((item, index) => (
                  <li key={index}>
                    <Link
                      to={item.link}
                      className="group inline-flex items-center gap-0 hover:gap-2 text-[13px] sm:text-sm text-slate-400 hover:text-purple-300 transition-all duration-200"
                    >
                      <span className="w-0 h-0.5 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-2.5 transition-all duration-200" />
                      <span>{item.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Industries: 2-column grid on mobile as well as desktop */}
          <div className="lg:col-span-4 space-y-3.5 sm:space-y-4 pt-6 border-t border-white/10 lg:pt-0 lg:border-t-0">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white/90">
              {footerLinks.industries.title}
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 sm:gap-x-6 gap-y-2.5">
              {footerLinks.industries.links.map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.link}
                    className="group inline-flex items-center gap-0 hover:gap-2 text-[13px] sm:text-sm text-slate-400 hover:text-purple-300 transition-all duration-200"
                  >
                    <span className="w-0 h-0.5 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-2.5 transition-all duration-200" />
                    <span>{item.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 sm:mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-xs sm:text-sm text-slate-500">
          <p className="text-center sm:text-left">
            © 2026 Nitya Sundaram Productions. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link to="/contact" className="hover:text-purple-300 transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-purple-300 transition-colors duration-200">
              Terms of Service
            </Link>
            <Link to="/contact" className="hover:text-purple-300 transition-colors duration-200">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
