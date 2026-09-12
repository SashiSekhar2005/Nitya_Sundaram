import React, { useState } from 'react';
import { Menu, X, ChevronRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router';

export default function MobileNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (isMenuOpen) {
      setOpenDropdown(null);
    }
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  };

  const toggleDropdown = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };

  const serviceDetails = {
    'All Services': {
      link: '/services',
      
    },
    'AI & ML': {
      link: '/services/ai&ml',
      subItems: [
        { label: 'AI Chatbots', link: '/services/ai&ml/ai_chatbots' },
        { label: 'Smart Data Solutions', link: '/services/ai&ml/smartdata' },
        { label: 'AI-powered Analytics', link: '/services/ai&ml/ai_powered' },
        { label: 'Predictive Modeling', link: '/services/ai&ml/predictive' }
      ]
    },
    'Product Development': {
      link: '/services/product_development',
      subItems: [
        { label: 'API Development', link: '/services/product_development/api_development' },
        { label: 'Website Development', link: '/services/Product_development/website_development' },
        { label: 'Mobile App Development', link: '/services/product_development/mobile_app_development' },
        { label: 'Software Development', link: '/services/product_development/software_development' }
      ]
    },
    'Design & Creativity': {
      link: '/services/design&creativity',
      subItems: [
        { label: 'UI/UX Design', link: '/services/design&creativity/ui_ux' },
        { label: 'Website & App UI Design', link: '/services/Product_development/web_app_ui_design' },
        { label: 'Branding & Visual Identity', link: '/services/product_development/branding_visual' }
      ]
    },
    'Digital Growth': {
      link: '/services/digital_growth',
      subItems: [
        { label: 'BULK SMS SERVICE', link: '/services/digitalgrowth/bulk_sms' },
        { label: 'EMAIL MARKETING', link: '/services/digitalgrowth/email_marketing' },
        { label: 'CONTENT MARKETING', link: '/services/digitalgrowth/content_markeing' },
        { label: 'SOCIAL MEDIA MARKETING', link: '/services/digitalgrowth/sociall_media' }
      ]
    },
    'Cloud & DevOps': {
      link: '/services/cloud&devops',
      subItems: [
        { label: 'CLOUD SETUP(AWS,GCP)', link: '/services/cloud&devops/cloudsetup' },
        { label: 'SERVER MANAGEMENT', link: '/services/cloud&devops/server_management' },
        { label: 'WEBSITE HOSTING', link: '/services/cloud&devops/website_hosting' },
        { label: 'PERFORMANCE OPTIMIZATION', link: '/services/cloud&devops/performance' }
      ]
    },
    'Cyber Security': {
      link: '/services/cybersecurity',
      subItems: [
        { label: 'SECURITY & QUALITY', link: '/services/cybersecurity/security_quality' },
        { label: 'WEBSITE & APP SECURITY', link: '/services/cybersecurity/website_app_security' },
        { label: 'PERFORMANCE & LOAD TESTING', link: '/services/cybersecurity/performance_load_testing' },
        { label: 'BACKUP & DISASTER', link: '/services/cybersecurity/backup_disaster' }
      ]
    }
  };

  const menuItems = [
    { label: 'HOME', link: '/' },
    { label: 'ABOUT', link: '/about' },
    { label: 'SERVICES', link: '/services' },
    { label: 'INDUSTRIES', link: '/industries' },
    { label: 'ROADMAP', link: '/roadmap' },
    { label: 'JOIN US', link: '/joinus' },
    { label: 'CONTACT', link: '/contact' }
  ];

  return (
    <>
      {/* Mobile Header */}
      <header className="lg:hidden fixed w-full  flex items-center justify-between p-1  bg-white border-b shadow-md z-50 mb-2--">
        <div className="flex items-center gap-1">
          <img
            src="/TechIMG/Realistic Nature Logo_result2.webp"
            loading="lazy"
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
                <Link
                  to={item.link || '#'}
                  className="block p-4 font-bold text-gray-900 hover:bg-gray-50 transition"
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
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