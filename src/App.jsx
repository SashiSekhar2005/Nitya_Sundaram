import { Button } from "@/components/ui/button";
import Nav from "./UI/Nav.jsx";
import { Route, Routes } from "react-router";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import Industries from "./pages/Industries.jsx";
import Roadmap from "./pages/Roadmap.jsx";
import Contact from "./pages/Contact.jsx";
import AIStudioWebsite from "./ServiceDataPages/Ai&Ml.jsx";

import Join from "./pages/Join.jsx";
import Footer from "./UI/Footer.jsx";
import { FloatingWhatsApp } from "./components/ui/WhatsAppButton.jsx";

import WebDevelopment from "./ServiceDataPages/Website.jsx";
import AppDevelopment from "./ServiceDataPages/Appdev.jsx";
import SoftwareDevelpoment from "./ServiceDataPages/Software.jsx";
import CloudDevelopment from "./ServiceDataPages/Cloud_dev.jsx";

import DigitalMarketing from "./ServiceDataPages/Digital_growth.jsx";
import Work from "./pages/Work.jsx";


function App() {
  return (
    <>
      <Nav />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/joinus" element={<Join />} />

        <Route path="/services">
          <Route path="/services/ai&ml" element={<AIStudioWebsite />} />
          <Route path="/services/appdevelopment" element={<AppDevelopment />} />
          <Route
            path="/services/websitedevelopment"
            element={<WebDevelopment />}
          />
          <Route
            path="/services/softwaredevelpoment"
            element={<SoftwareDevelpoment />}
          />
          
          <Route
            path="/services/digitalmarketing"
            element={<DigitalMarketing />}
          />
          <Route
            path="/services/cloud&webhosting"
            element={<CloudDevelopment />}
          />
          
        </Route>
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

export default App;
