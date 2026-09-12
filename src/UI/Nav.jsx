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


  return (
    <>
      {/* Desktop / Tablet: hidden on small screens */}
      <div className=" bg-white text-black lg:flex justify-between min-w-full items-center  hidden shadow-md z-50">
        <div className="flex items-center ">
          <img
          src="/TechIMG/Realistic Nature Logo_result2.webp"
          alt=""
          loading="lazy"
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
                    <div className="flex md:w-[300px] h-80 p-4 gap-4">
                      <div className=" pr-4">
                        <ul className="space-y-5">
                          <li
                            className=" cursor-pointer active:text-primary "
                            
                          >
                            <Link to="/services/ai&ml">AI & ML</Link>
                          </li>
                          <li
                            className="cursor-pointer hover:text-primary"
                            
                          >
                            <Link to="/services/websitedevelopment">Website Development</Link>
                          </li>
                          <li
                            className="cursor-pointer hover:text-primary"
                            
                          >
                            <Link to="/services/appdevelopment">App Development</Link>
                          </li>
                          <li
                            className="cursor-pointer hover:text-primary"
                           
                          >
                            <Link to="/services/softwaredevelpoment">Software Development</Link>
                          </li>
                          <li
                            className="cursor-pointer hover:text-primary"
                           
                          >
                            <Link to="/services/digitalmarketing">Digital Marketing</Link>
                          </li>

                          <li
                            className="cursor-pointer hover:text-primary"
                            
                          >
                            <Link to="/services/cloud&webhosting">Cloud & Devops</Link>
                          </li>
                          
                        </ul>
                      </div>

                      
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  
                 
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          <Link to="/industries">INDUSTRIES</Link>
          <Link to="/roadmap" className="text-md font-bold">
            ROADMAP
          </Link>
          <Link to="/joinus" className="text-md font-bold">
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
