import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { ArrowRight, Phone } from "lucide-react";
import { Link } from "react-router";
import React from "react";
import MobileNavbar from "./Phonenav";

const serviceLinks = [
  { label: "AI & ML", to: "/services/ai&ml" },
  { label: "Website Development", to: "/services/websitedevelopment" },
  { label: "App Development", to: "/services/appdevelopment" },
  { label: "Software Development", to: "/services/softwaredevelpoment" },
  { label: "Digital Marketing", to: "/services/digitalmarketing" },
  { label: "Cloud & DevOps", to: "/services/cloud&webhosting" },
];

const Nav = () => {
  return (
    <>
      {/* Desktop / Tablet: hidden on small screens */}
      <header className="hidden lg:block sticky top-0 z-50 w-full bg-white/85 backdrop-blur-xl backdrop-saturate-150 supports-[backdrop-filter]:bg-white/80 border-b border-white/60 text-black shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between gap-4 px-6 xl:px-10 py-2.5">
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <img
              src="/TechIMG/Realistic Nature Logo_result2.webp"
              alt="Nitya Sundaram Productions"
              loading="lazy"
              className="h-12 xl:h-14 w-auto object-contain"
            />
            <span className="text-base xl:text-lg font-bold tracking-tight whitespace-nowrap">
              NITYA SUNDARAM PRODUCTIONS
            </span>
          </Link>

          <nav className="flex items-center gap-5 xl:gap-7 text-xs xl:text-sm font-bold whitespace-nowrap">
            <Link to="/work" className="hover:text-amber-600 transition-colors">
              WORK
            </Link>

            <NavigationMenu>
              <NavigationMenuList className="gap-5 xl:gap-7">
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="h-auto bg-transparent px-0 py-0 text-xs xl:text-sm font-bold hover:bg-transparent hover:text-amber-600 focus:bg-transparent data-[state=open]:bg-transparent data-[state=open]:hover:bg-transparent data-[state=open]:focus:bg-transparent">
                    <Link to="/services">SERVICES</Link>
                  </NavigationMenuTrigger>

                  <NavigationMenuContent className="bg-white/95 backdrop-blur-xl border border-white/60">
                    <ul className="w-60 p-2 space-y-1">
                      {serviceLinks.map((service) => (
                        <li key={service.to}>
                          <Link
                            to={service.to}
                            className="block rounded-md px-3 py-2 text-sm font-semibold text-gray-800 hover:bg-amber-50 hover:text-amber-700 transition-colors"
                          >
                            {service.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="h-auto bg-transparent px-0 py-0 text-xs xl:text-sm font-bold hover:bg-transparent hover:text-amber-600 focus:bg-transparent data-[state=open]:bg-transparent data-[state=open]:hover:bg-transparent data-[state=open]:focus:bg-transparent">
                    <Link to="/about">ABOUT</Link>
                  </NavigationMenuTrigger>

                  <NavigationMenuContent className="bg-white/95 backdrop-blur-xl border border-white/60">
                    <div className="w-[360px] p-4 whitespace-normal space-y-3">
                      <div className="space-y-1">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-600">
                          About Nitya Sundaram Productions
                        </p>
                        <h3 className="text-sm font-bold text-gray-900">
                          Where Vision Meets Precision — And Ideas Become Legacy
                        </h3>
                      </div>

                      <p className="text-xs leading-relaxed text-gray-600 font-normal">
                        Rooted in clarity, purpose, and <span className="font-semibold text-gray-800">Execution Excellence</span>, Nitya Sundaram Productions (&ldquo;eternal beauty&rdquo;) is a creative and technology studio blending artistry, strategy, and scalable engineering to turn visionary ideas into lasting digital impact.
                      </p>

                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <Link
                          to="/roadmap"
                          className="rounded-lg bg-slate-50 hover:bg-amber-50 p-2.5 border border-slate-100 transition-colors"
                        >
                          <p className="text-[11px] font-bold text-gray-900">Our Roadmap</p>
                          <p className="text-[11px] text-gray-600 font-normal mt-0.5">
                            Process, stages &amp; delivery.
                          </p>
                        </Link>
                        <Link
                          to="/joinus"
                          className="rounded-lg bg-slate-50 hover:bg-amber-50 p-2.5 border border-slate-100 transition-colors"
                        >
                          <p className="text-[11px] font-bold text-gray-900">Join Our Team</p>
                          <p className="text-[11px] text-gray-600 font-normal mt-0.5">
                            Open roles &amp; studio culture.
                          </p>
                        </Link>
                      </div>

                      <Link
                        to="/about"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 hover:text-amber-700 transition-colors pt-1"
                      >
                        <span>Explore Our Full Story</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <Link to="/industries" className="hover:text-amber-600 transition-colors">
              INDUSTRIES
            </Link>
            <Link to="/contact" className="hover:text-amber-600 transition-colors">
              CONTACT
            </Link>
          </nav>

          {/* Right: Clickable Phone + Warm Gold CTA */}
          <div className="flex items-center gap-3 xl:gap-4 shrink-0">
            <a
              href="tel:+918637200635"
              className="inline-flex items-center gap-1.5 text-xs xl:text-sm font-semibold text-slate-700 hover:text-amber-600 transition-colors whitespace-nowrap"
              title="Call Nitya Sundaram Productions"
            >
              <Phone className="w-4 h-4 text-amber-600 shrink-0" />
              <span className="hidden xl:inline">+91 8637200635</span>
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-500 hover:to-yellow-600 text-slate-950 font-bold text-xs xl:text-sm px-4 py-2 shadow-sm shadow-amber-500/25 transition-all duration-200 whitespace-nowrap"
            >
              <span>Book a Free Call</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <MobileNavbar />
    </>
  );
};

export default Nav;
