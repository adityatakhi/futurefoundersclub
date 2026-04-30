import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Pages/Navbar.jsx";
import Footer from "./Pages/Footer.jsx";
import LandingPage from "./Pages/LandingPage.jsx";
import { Projects } from "./Pages/Projects.jsx";
import { About } from "./Pages/About.jsx";
import { Services } from "./Pages/Services.jsx";
import { Contact } from "./Pages/Contact.jsx";
import { useEffect } from "react";
import Lenis from "lenis";


const App = () => {

   useEffect(() => {
    const lenis = new Lenis({
      smooth: true,
      lerp: 0.08,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#0B0F19] text-white">
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
