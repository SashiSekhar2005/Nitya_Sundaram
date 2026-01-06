import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

import { Link } from "react-router";
import { useState } from "react";
import React from "react";
import MobileNavbar from "./Phonenav";


const Nav = () => {
  const [active, setActive] = useState("dev");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  return (
    <>
      {/* Desktop / Tablet: hidden on small screens */}
      <div className=" bg-white lg:flex justify-between min-w-full items-center  hidden shadow-md">
        <div className="flex items-center ">
          <img
          src="public/TechIMG/Realistic Nature Logo.png"
          alt=""
          className="w-28 ms-16"
        />
        <h1 className="text-2xl font-bold ms-2  ">NITYA  SUNDARAM  PRODUCTIONS</h1>
        </div>

        <div className="flex justify-around items-center gap-8 text-lg font-bold me-16">
          <Link to="/">HOME</Link>
          

          <div className="text-black">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-md font-bold">
                    <Link to="/services">SERVICES</Link>
                  </NavigationMenuTrigger>

                  <NavigationMenuContent>
                    <div className="flex md:w-[500px] h-100 p-4 gap-4">
                      <div className="w-3/7 border-r pr-4">
                        <ul className="space-y-2">
                          <li
                            className=" cursor-pointer active:text-primary "
                            onClick={() => setActive("dev")}
                          >
                            <Link to="/services/ai&ml">AI & ML</Link>
                          </li>
                          <li
                            className="cursor-pointer hover:text-primary"
                            onClick={() => setActive("product")}
                          >
                            <Link to="/services/product_development">Product Devlopment</Link>
                          </li>
                          <li
                            className="cursor-pointer hover:text-primary"
                            onClick={() => setActive("design")}
                          >
                            <Link to="/services/design&creativity">Design & Creativity</Link>
                          </li>
                          <li
                            className="cursor-pointer hover:text-primary"
                            onClick={() => setActive("digital")}
                          >
                            <Link to="/services/digitalgrowth">Digital Growth</Link>
                          </li>

                          <li
                            className="cursor-pointer hover:text-primary"
                            onClick={() => setActive("cloud")}
                          >
                            <Link to="/services/cloud&devops">CLOUD & DEVOPS</Link>
                          </li>
                          <li
                            className="cursor-pointer hover:text-primary"
                            onClick={() => setActive("cyber")}
                          >
                            <Link to="/services/cybersecurity">Cyber Security</Link>
                          </li>
                        </ul>
                      </div>

                      <div className="w-4/7  ">
                        {active === "dev" && (
                          <ul>
                            <li>
                              <Link to="/services/ai&ml/ai_chatbots">AI Chatbots</Link>
                            </li>
                            <li>
                              <Link to="/services/ai&ml/smartdata">Smart Data Solutions</Link>
                            </li>
                            <li>
                              <Link to="/services/ai&ml/ai_powered">AI-powered Analytics</Link>
                            </li>
                            <li>
                              <Link to="/services/ai&ml/predictive">Predictive Modeling</Link>
                            </li>
                          </ul>
                        )}

                        {active === "product" && (
                          <ul className="space-y-4">
                            <li>
                              <Link to="/services/product_development/api_development">API Development</Link>
                            </li>
                            <li>
                              <Link to="/services/Product_development/website_development">Website Development</Link>
                            </li>
                            <li>
                              <Link to="/services/product_development/mobile_app_development">Mobile App Development</Link>
                            </li>
                            <li>
                              <Link to="/services/product_development/software_development">Software Development</Link>
                            </li>
                          </ul>
                        )}

                        {active === "design" && (
                          <ul>
                            <li>
                              <Link to="/services/design&creativity/ui_ux">UI/UX Design</Link>
                            </li>
                            <li>
                              <Link to="/services/Product_development/web_app_ui_design">Website & App UI Design</Link>
                            </li>
                            <li>
                              <Link to="/services/product_development/branding_visual">Branding & Visual Identity</Link>
                            </li>
                          </ul>
                        )}

                        {active === "digital" && (
                          <ul>
                            <li>
                              <Link to="/services/digitalgrowth/bulk_sms">BULK SMS SERVICE</Link>
                            </li>
                            <li>
                              <Link to="/services/digitalgrowth/email_marketing">EMAIL  MARKETING</Link>
                            </li>
                            <li>
                              <Link to="/services/digitalgrowth/content_markeing">CONTENT  MARKETING</Link>
                            </li>
                            <li>
                              <Link to="/services/digitalgrowth/sociall_media">SOCIAL MEDIA MARKETING</Link>
                            </li>
                          </ul>
                        )}

                        {active === "cloud" && (
                          <ul>
                            <li>
                              <Link to="/services/cloud&devops/cloudsetup">CLOUD SETUP(AWS,GCP)</Link>
                            </li>
                            <li>
                              <Link to="/services/cloud&devops/server_management">SERVER MANAGEMENT</Link>
                            </li>
                            <li>
                              <Link to="/services/cloud&devops/website_hosting">WEBSITE HOSTING</Link>
                            </li>
                            <li>
                              <Link to="//services/cloud&devops/performance">PERFORMANCE OPTIMIZATION</Link>
                            </li>
                          </ul>
                        )}

                        {active === "cyber" && (
                          <ul>
                            <li>
                              <Link to="/services/cybersecurity/security_quality">SECURITY & QUALITY</Link>
                            </li>
                            <li>
                              <Link to="/services/cybersecurity/website_app_security">WEBSITE & APP SECURITY</Link>
                            </li>
                            <li>
                              <Link to="/services/cybersecurity/performance_load_testing">PERFORMANCE & LOAD TESTING</Link>
                            </li>
                            <li>
                              <Link to="/services/cybersecurity/backup_disaster">BACKUP & DISASTER</Link>
                            </li>
                          </ul>
                        )}
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-md font-bold">
                    <Link to="/industries">INDUSTRIES</Link>
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid grid-cols-2 gap-3 p-4 w-[600px] h-100">
                      <li className=" mx-auto">
                        <Link to="/industries/startups">STARTUPS & SaaS</Link>
                      </li>
                      <li className=" mx-auto">
                        <Link to="/industries/e_commerce">E-COMMERCE & RETAIL</Link>
                      </li>
                      <li>
                        <Link to="/industries/education">EDUCATION & ED-TECH</Link>
                      </li>
                      <li>
                        <Link to="/industries/manufacturing">MANUFACTURING</Link>
                      </li>
                      <li>
                        <Link to="/industries/healthcare">HEALTHCARE & MED TECH</Link>
                      </li>
                      <li>
                        <Link to="/industries/finance">FINTECH & BANKING</Link>
                      </li>
                      <li>
                        <Link to="/industries/education">LOGISTICS & & SUPPLY CHAIN</Link>
                      </li>
                      <li>
                        <Link to="/industries/realestate">REAL ESTATE</Link>
                      </li>
                      <li>
                        <Link to="/industries/media">MEDIA & ENTERTAINMENT</Link>
                      </li>
                      <li>
                        <Link to="/industries/travel">TRAVEL & TOURISM</Link>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>
          <Link to="/roadmap" className="text-md font-bold">
            ROADMAP
          </Link>
          <Link to="/contact" className="text-md font-bold">
            JOIN US
          </Link>
          <Link to="/contact" className="text-md font-bold">
            CONTACT
          </Link>
        </div>
      </div>

     
      <MobileNavbar />
         </>
  );
};

export default Nav;
