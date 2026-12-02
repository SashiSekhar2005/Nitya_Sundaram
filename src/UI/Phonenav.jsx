import React, { useState } from 'react';
import { Menu, X, ChevronDown, ArrowRight, Phone } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';

const serviceLinks = [
  { label: 'All Services', link: '/services' },
  { label: 'AI & ML', link: '/services/ai&ml' },
  { label: 'Website Development', link: '/services/websitedevelopment' },
  { label: 'App Development', link: '/services/appdevelopment' },
  { label: 'Software Development', link: '/services/softwaredevelpoment' },
  { label: 'Digital Marketing', link: '/services/digitalmarketing' },
  { label: 'Cloud & DevOps', link: '/services/cloud&webhosting' },
];

const menuItems = [
  { label: 'WORK', link: '/work' },
  { label: 'SERVICES', link: '/services', hasDropdown: true },
  { label: 'INDUSTRIES', link: '/industries' },
  { label: 'ABOUT', link: '/about' },
  { label: 'CONTACT', link: '/contact' },
];

export default function MobileNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const { pathname } = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen((prev) => {
      if (prev) setIsServicesOpen(false);
      return !prev;
    });
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsServicesOpen(false);
  };

  return (
    <>
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 w-full flex items-center justify-between px-3 py-2 bg-white/85 backdrop-blur-xl backdrop-saturate-150 supports-[backdrop-filter]:bg-white/80 border-b border-white/60 shadow-[0_4px_24px_rgba(0,0,0,0.06)] z-50">
        <Link to="/" className="flex items-center gap-2" onClick={closeMenu}>
          <img
            src="/TechIMG/Realistic Nature Logo_result2.webp"
            loading="lazy"
            alt="Logo"
            className="h-12 w-12 object-contain"
          />
          <span className="font-bold text-sm text-gray-900">NITYA SUNDARAM PRODUCTIONS</span>
        </Link>
        <button
          onClick={toggleMenu}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          className="p-2 rounded-lg text-gray-900 hover:bg-black/5 active:scale-95 transition me-1"
        >
          <AnimatePresence mode="wait" initial={false}>
            {isMenuOpen ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="block"
              >
                <X size={24} />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="block"
              >
                <Menu size={24} />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </header>

      {/* Backdrop overlay + Half-screen Animated Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden fixed inset-0 top-16 bg-black/30 backdrop-blur-[2px] z-30"
              onClick={closeMenu}
            />

            <motion.nav
              key="mobile-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="lg:hidden fixed top-16 right-0 bottom-0 w-1/2 min-w-[250px] max-w-sm bg-white/90 backdrop-blur-xl backdrop-saturate-150 border-l border-white/60 shadow-2xl z-40 flex flex-col justify-between overflow-y-auto"
            >
              <ul className="p-4 space-y-1.5">
                {menuItems.map((item, index) => {
                  const isActive =
                    item.link === '/'
                      ? pathname === '/'
                      : pathname.startsWith(item.link);

                  if (item.hasDropdown) {
                    return (
                      <motion.li
                        key={item.label}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.04 * index, duration: 0.2 }}
                      >
                        <button
                          type="button"
                          onClick={() => setIsServicesOpen((prev) => !prev)}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-sm transition-colors ${
                            isActive
                              ? 'bg-gray-900 text-white'
                              : 'text-gray-900 hover:bg-black/5'
                          }`}
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-200 ${
                              isServicesOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isServicesOpen && (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.22 }}
                              className="overflow-hidden pl-3 mt-1 space-y-1 border-l-2 border-gray-200 ml-3"
                            >
                              {serviceLinks.map((sub) => (
                                <li key={sub.link}>
                                  <Link
                                    to={sub.link}
                                    onClick={closeMenu}
                                    className={`block px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                                      pathname === sub.link
                                        ? 'bg-gray-900/10 text-gray-950'
                                        : 'text-gray-700 hover:bg-black/5 hover:text-gray-950'
                                    }`}
                                  >
                                    {sub.label}
                                  </Link>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </motion.li>
                    );
                  }

                  return (
                    <motion.li
                      key={item.label}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * index, duration: 0.2 }}
                    >
                      <Link
                        to={item.link}
                        onClick={closeMenu}
                        className={`block px-3.5 py-2.5 rounded-xl font-bold text-sm transition-colors ${
                          isActive
                            ? 'bg-gray-900 text-white'
                            : 'text-gray-900 hover:bg-black/5'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="p-4 border-t border-gray-200/70 space-y-2.5">
                <a
                  href="tel:+918637200635"
                  className="flex items-center justify-center gap-2 w-full py-2 px-4 rounded-xl bg-slate-100 text-gray-900 text-xs font-semibold hover:bg-slate-200 transition"
                >
                  <Phone size={14} className="text-amber-600" />
                  <span>+91 8637200635</span>
                </a>
                <Link
                  to="/contact"
                  onClick={closeMenu}
                  className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950 text-sm font-bold hover:from-amber-500 hover:to-yellow-600 active:scale-[0.98] transition shadow-sm"
                >
                  <span>Book a Free Call</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}