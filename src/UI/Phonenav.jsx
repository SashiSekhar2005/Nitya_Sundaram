import React, { useState } from 'react';
import { Menu, X, ChevronRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router';

export default function MobileNavbar() {
  const [isMainMenuOpen, setIsMainMenuOpen] = useState(false);
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleMainMenu = () => {
    setIsMainMenuOpen(!isMainMenuOpen);
    if (isMainMenuOpen) {
      setIsSideMenuOpen(false);
      setOpenDropdown(null);
    }
  };

  const openSideMenu = () => {
    setIsSideMenuOpen(true);
  };

  const closeSideMenu = () => {
    setIsSideMenuOpen(false);
    setOpenDropdown(null);
    setIsMainMenuOpen(false);   
  };

  const toggleDropdown = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };

  const mainMenuItems = [
    { label: 'Home', link: '/' },
    { label: 'About', link: '/about' },
    { label: 'More Options', action: openSideMenu },
    { label: 'Contact', link: '/contact' }
  ];

  const sideMenuItems = [
    {
      label: 'Services',
      dropdown: [
        { label: 'AI & ML', link: '/services/ai&ml' },
        { label: 'Product Development', link: '/services/product_development' },
        { label: 'Design & Creativity', link: '/services/design&creativity' },
        { label: 'Digital Growth', link: '/services/digitalgrowth' },
        { label: 'Cloud & DevOps', link: '/services/cloud&devops' },
        { label: 'Cyber Security', link: '/services/cybersecurity' }
      ]
    },
    {
      label: 'Industries',
      dropdown: [
        { label: 'Startups & SaaS', link: '/industries/startups' },
        { label: 'E-Commerce & Retail', link: '/industries/e_commerce' },
        { label: 'Education & Ed-Tech', link: '/industries/education' },
        { label: 'Manufacturing', link: '/industries/manufacturing' },
        { label: 'Healthcare & Med Tech', link: '/industries/healthcare' },
        { label: 'Fintech & Banking', link: '/industries/finance' }
      ]
    },
    {
      label: 'Roadmap',
      link: '/roadmap'
    }
  ];

  return (
    <>
        <header className="md:hidden flex items-center justify-between p-4 border-b">
            <span className="font-semibold">My App</span>
        <button onClick={toggleMainMenu}>
            {isMainMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        
      </header>

      {isMainMenuOpen && (
        <nav className="md:hidden absolute bg-white border-b w-full z-40">
          <ul>
            {mainMenuItems.map((item, index) => (
              <li key={index} className="border-t">
                {item.link ? (
                  <Link to={item.link} className="block p-4" onClick={closeSideMenu}>
                    {item.label}
                  </Link>
                ) : (
                  <button className="w-full text-left p-4 flex justify-between" onClick={item.action}>
                    {item.label}<X size={24} />
                  </button>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}

      {isSideMenuOpen && (
        <aside className="md:hidden absolute inset-0  bg-opacity-50 z-50">
          <div className="bg-white  h-full p-4 overflow-y-auto w-full">
            <button className="mb-4" onClick={closeSideMenu}>
              <X size={24} />
            </button>
            <ul>
              {sideMenuItems.map((item, index) => (
                <li key={index} className="border-t">
                  {item.dropdown ? (
                    <>
                      <button
                        className="w-full text-left p-4 flex justify-between items-center"
                        onClick={() => toggleDropdown(index)}
                      >
                        {item.label}
                        {openDropdown === index ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                      </button>
                      {openDropdown === index && (
                        <ul className="bg-gray-100">
                          {item.dropdown.map((subItem, subIndex) => (
                            <li key={subIndex} className="border-t">
                              <Link
                                to={subItem.link}
                                className="block p-4 pl-8"
                                onClick={closeSideMenu}
                              >
                                {subItem.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link
                      to={item.link}
                      className="block p-4"
                      onClick={closeSideMenu}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      )} 
    </>
    



  );
}