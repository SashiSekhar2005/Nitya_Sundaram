import { Button } from "@/components/ui/button"
import Nav from './UI/Nav.jsx'
import { Route, Routes } from "react-router";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import Industries from "./pages/Industries.jsx";
import Roadmap from "./pages/Roadmap.jsx";
import Contact from "./pages/Contact.jsx";
import Aiml from "./SERVICES_PAGE/Aiml.jsx";
import Product from "./SERVICES_PAGE/Product.jsx";
import Design from "./SERVICES_PAGE/Design.jsx";
import Digital from "./SERVICES_PAGE/Digital.jsx";
import Cloud from "./SERVICES_PAGE/Cloud.jsx";
import Cyber from "./SERVICES_PAGE/Cyber.jsx";
import { Api_development, Mobile_app_development, Software_devlopment, Website_development } from "./ServiceDataPages/ProductDevelopment.jsx";
import { Ai_chatbots, Ai_powered, Predictive, Smartdata } from "./ServiceDataPages/Ai&Ml.jsx";
import { Branding_visual, Uiux, Web_app_ui_design } from "./ServiceDataPages/Design_creativity.jsx";
import { Cloud_set, Performance_optimization, Server_management, Website_hosting } from "./ServiceDataPages/Cloud_dev.jsx";
import { Bulk_sms, Content_marking, Email_marketing, Social_media } from "./ServiceDataPages/Digital_growth.jsx";
import { Backup_disaster, Performance_load_testing, Security_quality, Website_app_security } from "./ServiceDataPages/Cyber_security.jsx";
import Startups from "./Industries/Startups.jsx";
import E_commerce from "./Industries/E_commerce.jsx";
import Education from "./Industries/Education.jsx";
import Manufacturing from "./Industries/Manufacturing.jsx";
import Healthcare from "./Industries/Healthcare.jsx";
import Fintech from "./Industries/Fintech.jsx";
import Logistics from "./Industries/Logistic.jsx";
import Realstate from "./Industries/Realstate.jsx";
import Media from "./Industries/Media.jsx";
import Travel from "./Industries/Travel.jsx";
import Join from "./pages/Join.jsx";





function App() {
  return (

    <>
    <Nav />
   


    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/industries" element={<Industries />} />
      <Route path="/roadmap" element={<Roadmap />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/joinus" element={<Join />} />

      <Route path="/services">
        <Route path="/services/ai&ml" element={<Aiml />} />
        <Route path="/services/Product_development" element={<Product />} />
        <Route path="/services/design&creativity" element={<Design />} />
        <Route path="/services/digitalgrowth" element={<Digital />} />
        <Route path="/services/cloud&devops" element={<Cloud />} />
        <Route path="/services/cybersecurity" element={<Cyber />} />
        
      </Route>

      <Route path="">
        <Route path="/services/ai&ml/ai_chatbots" element={<Ai_chatbots />} />
        <Route path="/services/ai&ml/smartdata" element={<Smartdata />} />
        <Route path="/services/ai&ml/ai_powered" element={<Ai_powered />} />
        <Route path="/services/ai&ml/predictive" element={<Predictive />} />
        
        
      </Route>

      <Route path="">
        <Route path="/services/product_development/api_development" element={<Api_development />} />
        <Route path="/services/Product_development/website_development" element={<Website_development />} />
        <Route path="/services/product_development/mobile_app_development" element={<Mobile_app_development />} />
        <Route path="/services/product_development/software_development" element={<Software_devlopment />} />
        
        
      </Route>

      <Route path="">
        <Route path="/services/design&creativity/uiux" element={<Uiux />} />
        <Route path="/services/Product_development/web_app_ui_design" element={<Web_app_ui_design />} />
        <Route path="/services/product_development/branding_visual" element={<Branding_visual />} />
        
        
        
      </Route>


      <Route path="">
        <Route path="/services/digitalgrowth/bulk_sms" element={<Bulk_sms />} />
        <Route path="/services/digitalgrowth/email_marketing" element={<Email_marketing />} />
        <Route path="/services/digitalgrowth/content_markeing" element={<Content_marking />} />
        <Route path="/services/digitalgrowth/sociall_media" element={<Social_media />} />
        
        
      </Route>


      <Route path="">
        <Route path="/services/cloud&devops/cloudsetup" element={<Cloud_set />} />
        <Route path="/services/cloud&devops/server_management" element={<Server_management />} />
        <Route path="/services/cloud&devops/website_hosting" element={<Website_hosting />} />
        <Route path="/services/cloud&devops/performance" element={<Performance_optimization />} />
        
        
      </Route>

       <Route path="">
        <Route path="/services/cybersecurity/security_quality" element={<Security_quality />} />
        <Route path="/services/cybersecurity/website_app_security" element={<Website_app_security />} />
        <Route path="/services/cybersecurity/performance_load_testing" element={<Performance_load_testing />} />
        <Route path="/services/cybersecurity/backup_disaster" element={<Backup_disaster />} />
        
        
      </Route>


      <Route path="">
        <Route path="/industries/startups" element={<Startups />} />
        <Route path="/industries/e_commerce" element={<E_commerce />} />
        <Route path="/industries/education" element={<Education />} />
        <Route path="/industries/manufacturing" element={<Manufacturing />} />
        <Route path="/industries/healthcare" element={<Healthcare/>} />
        <Route path="/industries/fintech" element={<Fintech />} />
        <Route path="/industries/logistics" element={<Logistics />} />
        <Route path="/industries/realstate" element={<Realstate />} />
        <Route path="/industries/media" element={<Media />} />
        <Route path="/industries/travel" element={<Travel />} />
        
        
      </Route>

      

    </Routes>
    </>
  )
}

export default App