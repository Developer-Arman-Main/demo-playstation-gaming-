/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Gamepad2, Menu, X, Instagram, Trophy, Calendar } from "lucide-react";

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "HOME" },
    { id: "about", label: "ABOUT" },
    { id: "features", label: "FEATURES" },
    { id: "pricing", label: "PRICING" },
    { id: "gallery", label: "GALLERY" },
    { id: "book", label: "BOOK TERMINAL" },
    { id: "contact", label: "LOCATION" },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          isScrolled
            ? "py-3 bg-black/85 backdrop-blur-md border-b border-ps-light-blue/20 box-neon-blue"
            : "py-5 bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12">
            
            {/* Logo */}
            <div 
              onClick={() => handleNavClick("home")}
              className="flex items-center space-x-2.5 cursor-pointer group select-none"
            >
              <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-ps-light-blue to-neon-purple p-[1px] box-neon-blue transition-transform duration-300 group-hover:scale-110">
                <div className="w-full h-full bg-black rounded-lg flex items-center justify-center">
                  <span className="font-display font-black text-neon-cyan text-sm tracking-tighter">PS</span>
                </div>
                {/* Micro pulse indicator */}
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-neon-pink animate-ping" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-white text-base tracking-widest leading-none">
                  PLAYSTATION
                </span>
                <span className="font-mono text-[9px] text-neon-pink tracking-widest leading-none mt-1 group-hover:text-neon-cyan transition-colors">
                  GAMING TOHANA
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-display font-semibold tracking-widest transition-all duration-300 relative group cursor-pointer ${
                      isActive 
                        ? "text-neon-cyan" 
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    <span className="relative z-10">{item.label}</span>
                    
                    {/* Active Background Pill Glow */}
                    {isActive && (
                      <span className="absolute inset-0 bg-ps-light-blue/10 rounded-lg border border-ps-light-blue/30 box-neon-blue" />
                    )}

                    {/* Hover Glow line under non-active items */}
                    {!isActive && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-neon-pink transition-all duration-300 group-hover:w-2/3" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right Action Widgets (Instagram link + direct CTA) */}
            <div className="hidden md:flex items-center space-x-4">
              <a
                href="https://www.instagram.com/playstation_gaming10"
                target="_blank"
                rel="noreferrer"
                className="p-2 text-gray-400 hover:text-neon-pink transition-colors duration-300 rounded-lg bg-gray-900/50 border border-gray-800 hover:border-neon-pink/40"
                title="Follow @playstation_gaming10"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <button
                onClick={() => handleNavClick("book")}
                className="px-4 py-2 rounded-lg text-[10px] font-display font-extrabold tracking-widest uppercase text-white bg-gradient-to-r from-ps-light-blue to-neon-purple hover:from-neon-cyan hover:to-ps-light-blue transition-all duration-300 border border-ps-light-blue/50 hover:border-neon-cyan box-neon-blue hover:scale-105 active:scale-95 cursor-pointer"
              >
                BOOK PLAY
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-3">
              <a
                href="https://www.instagram.com/playstation_gaming10"
                target="_blank"
                rel="noreferrer"
                className="p-2 text-gray-400 hover:text-neon-pink transition-colors duration-300 rounded-lg bg-gray-900/50 border border-gray-800"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-900 border border-gray-800 focus:outline-none"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5 text-neon-pink" /> : <Menu className="w-5 h-5 text-neon-cyan" />}
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* Mobile Drawer Navigation overlay */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-500 md:hidden ${
          isMobileMenuOpen 
            ? "opacity-100 pointer-events-auto" 
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop overlay */}
        <div 
          onClick={() => setIsMobileMenuOpen(false)}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm" 
        />
        
        {/* Drawer panel */}
        <div
          className={`absolute top-0 right-0 w-[280px] h-full bg-[#07070c] border-l border-ps-light-blue/20 box-neon-blue p-6 flex flex-col justify-between transition-transform duration-500 ease-out ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            {/* Header / Logo */}
            <div className="flex items-center justify-between pb-6 border-b border-gray-800">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded bg-ps-light-blue flex items-center justify-center">
                  <span className="font-display font-black text-white text-xs">PS</span>
                </div>
                <span className="font-display font-bold text-sm text-white tracking-widest">
                  TOHANA ZONE
                </span>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1 rounded-full hover:bg-gray-800"
              >
                <X className="w-5 h-5 text-gray-400 hover:text-white" />
              </button>
            </div>

            {/* Menu Items */}
            <div className="flex flex-col space-y-2 mt-6">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl font-display font-bold tracking-widest text-xs uppercase transition-all duration-300 relative ${
                      isActive 
                        ? "text-neon-cyan bg-ps-light-blue/15 border border-ps-light-blue/30 box-neon-blue" 
                        : "text-gray-400 hover:text-white hover:bg-gray-900 border border-transparent"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom widgets inside Mobile drawer */}
          <div className="border-t border-gray-800 pt-6">
            <div className="bg-[#0c0c16] rounded-xl p-4 border border-ps-light-blue/10 mb-4">
              <div className="flex items-center space-x-2 text-neon-pink mb-1">
                <Trophy className="w-4 h-4 animate-bounce" />
                <span className="font-display font-bold text-[10px] tracking-wider">WEEKLY TOURNAMENTS</span>
              </div>
              <p className="font-mono text-[9px] text-gray-400">
                Join the battle at Prabhakar Colony, Tohana!
              </p>
            </div>
            
            <button
              onClick={() => handleNavClick("book")}
              className="w-full py-3 rounded-xl text-xs font-display font-extrabold tracking-widest uppercase text-white bg-gradient-to-r from-ps-light-blue to-neon-purple box-neon-blue"
            >
              BOOK PLAY
            </button>
            
            <p className="text-center font-mono text-[8px] text-gray-500 mt-4 tracking-widest">
              INSTAGRAM: @playstation_gaming10
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
