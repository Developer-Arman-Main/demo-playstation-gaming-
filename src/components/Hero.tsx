/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Gamepad2, Calendar, DollarSign, Image, Instagram, Trophy, ChevronRight } from "lucide-react";

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Tech Typography & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left relative overflow-hidden">
            
            {/* PlayStation Symbol Decor from Vibrant Palette theme */}
            <div className="absolute top-0 right-4 hidden sm:flex space-x-6 ps-symbol select-none pointer-events-none">
              <div className="text-blue-500">Δ</div>
              <div className="text-red-500">Ο</div>
              <div className="text-purple-500 text-2xl">X</div>
              <div className="text-pink-500">□</div>
            </div>

            {/* Tagline / Badge */}
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-[#0d0c1b]/80 border border-cyan-500/40 text-[9px] font-display font-extrabold text-cyan-400 tracking-widest uppercase animate-pulse box-neon-cyan">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
              <span>THE ULTIMATE GAMING ARENA IN TOHANA</span>
            </div>

            {/* Main Cyber Heading - Vibrant Palette Style */}
            <div className="z-10">
              <h4 className="text-cyan-400 font-bold tracking-widest text-sm mb-2 uppercase">
                // NEXT-GEN ARENA
              </h4>
              <h1 className="font-display font-black italic text-5xl sm:text-6xl md:text-7xl text-white tracking-tighter leading-tight mb-4">
                UNLEASH THE<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">
                  FUTURE OF PLAY
                </span>
              </h1>
            </div>

            {/* Description */}
            <p className="font-sans text-gray-300 text-sm md:text-base max-w-lg leading-relaxed font-light">
              Experience ultra-premium PlayStation gaming in Tohana's finest luxury lounge. Powered by high-speed next-gen <span className="text-neon-cyan font-semibold">PS5</span> & <span className="text-neon-pink font-semibold">PS4 Pro</span> consoles, high-refresh Ultra HD displays, comfortable ambient bean bags, and premium force-feedback racing wheels.
            </p>

            {/* Information Bullets / Specs */}
            <div className="grid grid-cols-2 gap-4 w-full max-w-md border-y border-gray-800 py-5">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-lg bg-ps-light-blue/10 flex items-center justify-center border border-ps-light-blue/20">
                  <span className="text-xs font-display font-black text-neon-cyan">5K</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-gray-500 uppercase leading-none">DISPLAYS</span>
                  <span className="text-xs font-display font-bold text-white leading-none mt-1">ULTRA HD 4K</span>
                </div>
              </div>
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-lg bg-neon-pink/10 flex items-center justify-center border border-neon-pink/20">
                  <Trophy className="w-4 h-4 text-neon-pink" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-gray-500 uppercase leading-none">COMMUNITY</span>
                  <span className="text-xs font-display font-bold text-white leading-none mt-1">TOURNAMENTS</span>
                </div>
              </div>
            </div>

            {/* Interactive Button Grid */}
            <div className="flex flex-wrap gap-4 pt-2 w-full">
              <button
                onClick={() => onNavigate("book")}
                className="px-6 py-3 rounded-xl text-xs font-display font-black tracking-widest uppercase text-white bg-gradient-to-r from-ps-light-blue to-neon-purple border border-ps-light-blue/40 hover:border-neon-cyan box-neon-blue hover:scale-105 active:scale-95 transition-all duration-300 flex items-center space-x-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>BOOK DEMO PLAY</span>
              </button>

              <button
                onClick={() => onNavigate("pricing")}
                className="px-6 py-3 rounded-xl text-xs font-display font-bold tracking-widest uppercase text-gray-300 hover:text-white bg-gray-900/40 border border-gray-800 hover:border-neon-pink/40 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center space-x-2 cursor-pointer"
              >
                <DollarSign className="w-4 h-4 text-neon-pink" />
                <span>PRICING</span>
              </button>

              <button
                onClick={() => onNavigate("gallery")}
                className="px-6 py-3 rounded-xl text-xs font-display font-bold tracking-widest uppercase text-gray-300 hover:text-white bg-gray-900/40 border border-gray-800 hover:border-neon-cyan/40 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center space-x-2 cursor-pointer"
              >
                <Image className="w-4 h-4 text-neon-cyan" />
                <span>GALLERY</span>
              </button>

              <a
                href="https://www.instagram.com/playstation_gaming10"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-xl text-xs font-display font-bold tracking-widest uppercase text-gray-300 hover:text-neon-pink bg-gray-900/40 border border-gray-800 hover:border-neon-pink/40 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center space-x-2 cursor-pointer"
              >
                <Instagram className="w-4 h-4" />
                <span>INSTAGRAM</span>
              </a>
            </div>

            {/* Address Hint */}
            <p className="font-mono text-[9px] text-gray-500 uppercase tracking-widest pt-2">
              📍 Near Kakkar Hospital, Prabhakar Colony, Tohana, Haryana
            </p>
          </div>

          {/* Right Column: Floating Console & Controller Mockups + Real Lounge Photos */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            {/* Animated RGB Rings in background of images */}
            <div className="absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full border-2 border-dashed border-ps-light-blue/20 animate-spin [animation-duration:25s] pointer-events-none" />
            <div className="absolute w-60 h-60 sm:w-64 sm:h-64 rounded-full border-2 border-dotted border-neon-pink/20 animate-spin [animation-duration:15s] [animation-direction:reverse] pointer-events-none" />
            
            {/* Luxury Glass Frame displaying Real-Life Lounge (input_file_1.png) */}
            <div className="relative z-10 w-[95%] sm:w-full max-w-sm rounded-2xl glass-panel border border-ps-light-blue/30 p-3 box-neon-blue hover:border-neon-cyan/50 transition-all duration-500 hover:scale-[1.02] group">
              <div className="relative aspect-[3/4] sm:aspect-square overflow-hidden rounded-xl bg-black">
                {/* Real Lounge Image */}
                <img
                  src="/input_file_1.png"
                  alt="PlayStation Gaming Lounge Interior Tohana"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Scanline overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                
                {/* Real-time neon pulse overlay inside card */}
                <div className="absolute inset-0 bg-neon-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                {/* Glowing floating label */}
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-lg bg-black/75 backdrop-blur-md border border-gray-800">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-display font-black text-xs text-white tracking-widest">
                        MAIN GAMING ARENA
                      </h4>
                      <p className="font-mono text-[9px] text-neon-pink mt-0.5">
                        REAL AMBIENT RGB LIGHTS
                      </p>
                    </div>
                    <div className="flex space-x-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-pulse" />
                      <span className="w-1.5 h-1.5 rounded-full bg-neon-pink animate-pulse [animation-delay:0.3s]" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Controller floating on top right of the frame */}
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-black/90 rounded-full border border-neon-pink/40 flex items-center justify-center p-3 animate-bounce [animation-duration:4s] box-neon-pink pointer-events-none">
                <svg
                  className="w-12 h-12 text-neon-pink drop-shadow-[0_0_10px_rgba(255,0,127,0.5)]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                >
                  <path d="M15.5 5.5C18 5.5 20 7.5 20 10c0 3-1.5 6-3.5 7.5S13.5 19 12 19s-3-.5-4.5-1.5S4 13 4 10c0-2.5 2-4.5 4.5-4.5h7z" />
                </svg>
              </div>

              {/* Custom specs ribbon inside Hero image */}
              <span className="absolute top-4 left-4 px-2.5 py-1 rounded bg-ps-light-blue/90 text-[8px] font-mono text-white tracking-widest font-bold uppercase border border-neon-cyan/30">
                Lounge View
              </span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
