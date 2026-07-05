/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import IntroLoader from "./components/IntroLoader";
import BackgroundGlow from "./components/BackgroundGlow";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Features from "./components/Features";
import Pricing from "./components/Pricing";
import Gallery from "./components/Gallery";
import BookingTerminal from "./components/BookingTerminal";
import PaymentSection from "./components/PaymentSection";
import Footer from "./components/Footer";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("home");

  // Track scroll position to update active navbar links
  useEffect(() => {
    if (isLoading) return;

    const handleScroll = () => {
      const sections = ["home", "about", "features", "pricing", "gallery", "book", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isLoading]);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    
    // Smooth scrolling to section ID
    const targetEl = document.getElementById(sectionId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setActiveSection("home");
  };

  return (
    <div className="relative min-h-screen text-white bg-[#020204] font-sans antialiased overflow-x-hidden">
      
      {/* Absolute Loading Boot Screen */}
      {isLoading ? (
        <IntroLoader onComplete={() => setIsLoading(false)} />
      ) : (
        <div className="relative z-10 flex flex-col min-h-screen animate-fade-in">
          
          {/* Futuristic Canvas Grid Background effects */}
          <BackgroundGlow />

          {/* Frosted Glass Navbar */}
          <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

          {/* Sections list */}
          <main className="flex-grow">
            
            {/* HERO SECTION */}
            <Hero onNavigate={handleNavigate} />

            {/* ABOUT SECTION */}
            <About />

            {/* FEATURES SECTION */}
            <Features />

            {/* PRICING PLANS */}
            <Pricing />

            {/* REVIEWS & REAL INSTAGRAM PHOTOS GALLERY */}
            <Gallery />

            {/* RESERVATIONS WORKSPACE DESK */}
            <BookingTerminal />

            {/* PAYMENT CHANNELS SETUP */}
            <PaymentSection />

          </main>

          {/* FOOTER & ADDRESS INFO */}
          <Footer onScrollToTop={handleScrollToTop} />

        </div>
      )}

      {/* Animation classes definitions injected globally */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.98); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
}

