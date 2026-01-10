import React, { useState } from 'react';
import { Menu, X, ChevronRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router';

export default function MobileNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [activeService, setActiveService] = useState(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (isMenuOpen) {
      setOpenDropdown(null);
      setActiveService(null);
    }
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
    setActiveService(null);
  };

  const toggleDropdown = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };

  const serviceDetails = {
    'AI & ML': [
      { label: 'AI Chatbots', link: '/services/ai&ml/ai_chatbots' },
      { label: 'Smart Data Solutions', link: '/services/ai&ml/smartdata' },
      { label: 'AI-powered Analytics', link: '/services/ai&ml/ai_powered' },
      { label: 'Predictive Modeling', link: '/services/ai&ml/predictive' }
    ],
    'Product Development': [
      { label: 'API Development', link: '/services/product_development/api_development' },
      { label: 'Website Development', link: '/services/Product_development/website_development' },
      { label: 'Mobile App Development', link: '/services/product_development/mobile_app_development' },
      { label: 'Software Development', link: '/services/product_development/software_development' }
    ],
    'Design & Creativity': [
      { label: 'UI/UX Design', link: '/services/design&creativity/ui_ux' },
      { label: 'Website & App UI Design', link: '/services/Product_development/web_app_ui_design' },
      { label: 'Branding & Visual Identity', link: '/services/product_development/branding_visual' }
    ],
    'Digital Growth': [
      { label: 'BULK SMS SERVICE', link: '/services/digitalgrowth/bulk_sms' },
      { label: 'EMAIL MARKETING', link: '/services/digitalgrowth/email_marketing' },
      { label: 'CONTENT MARKETING', link: '/services/digitalgrowth/content_markeing' },
      { label: 'SOCIAL MEDIA MARKETING', link: '/services/digitalgrowth/sociall_media' }
    ],
    'Cloud & DevOps': [
      { label: 'CLOUD SETUP(AWS,GCP)', link: '/services/cloud&devops/cloudsetup' },
      { label: 'SERVER MANAGEMENT', link: '/services/cloud&devops/server_management' },
      { label: 'WEBSITE HOSTING', link: '/services/cloud&devops/website_hosting' },
      { label: 'PERFORMANCE OPTIMIZATION', link: '/services/cloud&devops/performance' }
    ],
    'Cyber Security': [
      { label: 'SECURITY & QUALITY', link: '/services/cybersecurity/security_quality' },
      { label: 'WEBSITE & APP SECURITY', link: '/services/cybersecurity/website_app_security' },
      { label: 'PERFORMANCE & LOAD TESTING', link: '/services/cybersecurity/performance_load_testing' },
      { label: 'BACKUP & DISASTER', link: '/services/cybersecurity/backup_disaster' }
    ]
  };

  const menuItems = [
    { label: 'HOME', link: '/' },
    { label: 'ABOUT', link: '/about' },
    {
      label: 'SERVICES',
      dropdown: [
        { label: 'AI & ML' },
        { label: 'Product Development' },
        { label: 'Design & Creativity' },
        { label: 'Digital Growth' },
        { label: 'Cloud & DevOps' },
        { label: 'Cyber Security' }
      ]
    },
    {
      label: 'INDUSTRIES',
      dropdown: [
        { label: 'Startups & SaaS', link: '/industries/startups' },
        { label: 'E-Commerce & Retail', link: '/industries/e_commerce' },
        { label: 'Education & Ed-Tech', link: '/industries/education' },
        { label: 'Manufacturing', link: '/industries/manufacturing' },
        { label: 'Healthcare & Med Tech', link: '/industries/healthcare' },
        { label: 'Fintech & Banking', link: '/industries/finance' },
        { label: 'Logistics & Supply Chain', link: '/industries/logistics' },
        { label: 'Real Estate', link: '/industries/realestate' },
        { label: 'Media & Entertainment', link: '/industries/media' },
        { label: 'Travel & Tourism', link: '/industries/travel' }
      ]
    },
    { label: 'ROADMAP', link: '/roadmap' },
    { label: 'JOIN US', link: '/joinus' },
    { label: 'CONTACT', link: '/contact' }
  ];

  return (
    <>
      {/* Mobile Header */}
      <header className="lg:hidden fixed w-full  flex items-center justify-between p-1  bg-white border-b shadow-md z-50">
        <div className="flex items-center gap-1">
          <img
            src="public/TechIMG/Realistic Nature Logo.png"
            alt="Logo"
            className="size-15 ms-1"
          />
          <span className="font-bold text-sm text-gray-900">NITYA SUNDARAM PRODUCTIONS</span>
        </div>
        <button
          onClick={toggleMenu}
          className="p-2 hover:bg-gray-100 rounded-md transition me-2"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <nav className="lg:hidden fixed inset-0 top-16 bg-white z-40 overflow-y-auto ">
          <ul className="divide-y">
            {menuItems.map((item, index) => (
              <li key={index}>
                {item.dropdown ? (
                  <>
                    <button
                      className="w-full text-left p-4 flex justify-between items-center font-bold text-gray-900 hover:bg-gray-50 transition"
                      onClick={() => toggleDropdown(index)}
                    >
                      {item.label}
                      {openDropdown === index ? (
                        <ChevronDown size={20} />
                      ) : (
                        <ChevronRight size={20} />
                      )}
                    </button>
                    {openDropdown === index && (
                      <ul className="bg-gray-50 border-t">
                        {item.dropdown.map((subItem, subIndex) => (
                          <li key={subIndex}>
                            {item.label === 'SERVICES' && serviceDetails[subItem.label] ? (
                              <>
                                <button
                                  className="w-full text-left p-4 pl-8 text-gray-700 hover:bg-gray-100 transition border-b flex justify-between items-center"
                                  onClick={() => setActiveService(activeService === subItem.label ? null : subItem.label)}
                                >
                                  <span>{subItem.label}</span>
                                  {activeService === subItem.label ? (
                                    <ChevronDown size={16} />
                                  ) : (
                                    <ChevronRight size={16} />
                                  )}
                                </button>
                                {activeService === subItem.label && (
                                  <ul className="bg-white pl-4">
                                    {serviceDetails[subItem.label].map((detail, detailIndex) => (
                                      <li key={detailIndex}>
                                        <Link
                                          to={detail.link}
                                          className="block p-3 pl-8 text-gray-600 text-sm hover:bg-gray-100 transition border-b last:border-b-0"
                                          onClick={closeMenu}
                                        >
                                          {detail.label}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </>
                            ) : (
                              <Link
                                to={subItem.link}
                                className="block p-4 pl-8 text-gray-700 hover:bg-gray-100 transition border-b last:border-b-0"
                                onClick={closeMenu}
                              >
                                {subItem.label}
                              </Link>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link
                    to={item.link}
                    className="block p-4 font-bold text-gray-900 hover:bg-gray-50 transition"
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* Backdrop overlay */}
      {isMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 top-16 bg-black bg-opacity-20 z-30"
          onClick={closeMenu}
        />
      )}
    </>
  );
}