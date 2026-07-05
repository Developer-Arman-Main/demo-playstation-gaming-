/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Gamepad2, Tv, Sofa, Flame, Trophy, Users, ShieldCheck } from "lucide-react";

export default function About() {
  const specs = [
    {
      icon: <Gamepad2 className="w-5 h-5 text-neon-cyan" />,
      title: "Next-Gen Consoles",
      description: "Multiple PS5 & PS4 Pro systems loaded with the newest titles.",
    },
    {
      icon: <Tv className="w-5 h-5 text-ps-light-blue" />,
      title: "Ultra HD Screens",
      description: "Lag-free displays tuned specifically for fast competitive response.",
    },
    {
      icon: <Sofa className="w-5 h-5 text-neon-pink" />,
      title: "Cozy Bean Bags",
      description: "Comfortable custom seating for extended, tireless gaming sessions.",
    },
    {
      icon: <Flame className="w-5 h-5 text-neon-purple" />,
      title: "RGB Ambience",
      description: "Dazzling neon lights synced to deliver a true sci-fi gamer mood.",
    },
    {
      icon: <Trophy className="w-5 h-5 text-neon-green" />,
      title: "Weekly Tournaments",
      description: "Show off your skills in local tournaments with premium prizes.",
    },
    {
      icon: <Users className="w-5 h-5 text-neon-cyan" />,
      title: "Multiplayer Madness",
      description: "Squad up or face your friends in ultimate split-screen or online duels.",
    },
  ];

  return (
    <section 
      id="about" 
      className="relative py-20 border-t border-gray-900 overflow-hidden"
    >
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-ps-light-blue/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-extrabold text-xs tracking-widest text-neon-cyan uppercase mb-3">
            // OUR LOUNGE
          </h2>
          <h3 className="font-display font-black text-3xl sm:text-4xl text-white tracking-widest uppercase">
            REDEFINING THE <span className="text-neon-pink">GAMING</span> EXPERIENCE
          </h3>
          <div className="w-24 h-1 bg-gradient-to-r from-ps-light-blue via-neon-cyan to-neon-pink mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Storefront Presentation with real image */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative rounded-2xl glass neon-cyan p-3 group transition-all duration-500 max-w-sm">
              
              {/* Entrance Image Frame (input_file_0.png) */}
              <div className="relative overflow-hidden rounded-xl aspect-[9/16] max-h-[500px]">
                <img
                  src="/input_file_0.png"
                  alt="PlayStation Gaming Lounge Tohana Storefront"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Cyberpunk overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-lg bg-black/85 backdrop-blur-md border border-gray-800">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4 text-neon-cyan" />
                    <div>
                      <h4 className="font-display font-extrabold text-[10px] text-white tracking-wider">
                        ESTABLISHED IN TOHANA
                      </h4>
                      <p className="font-mono text-[8px] text-gray-400">
                        Prabhakar Colony, Tohana, Haryana
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Caption Tag */}
              <span className="absolute top-6 left-6 px-3 py-1 bg-neon-pink text-[8px] font-mono text-white tracking-widest uppercase rounded border border-white/20">
                Lounge Entrance
              </span>
            </div>
          </div>

          {/* Right Column: Detailed narrative & features grid */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div>
              <h4 className="font-display font-bold text-xl text-white mb-3">
                Welcome to Prabhakar Colony's Cyber-Dome
              </h4>
              <p className="font-sans text-gray-300 text-sm leading-relaxed font-light">
                Located near Kakkar Hospital in Tohana, <span className="text-white font-semibold">PlayStation Gaming</span> is not just a gaming café—it's a luxury gaming sanctuary. We have carefully curated every element, from custom RGB LED rigs to supportive bean bags, guaranteeing a truly premium experience. Grab a cold energy drink, sink into comfort, and enjoy your favorite titles with buddies in a futuristic, zero-lag environment.
              </p>
            </div>

            {/* Spec Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              {specs.map((spec, idx) => (
                <div 
                  key={idx}
                  className="flex space-x-4 p-4 rounded-xl bg-[#08080f]/50 border border-gray-900 hover:border-ps-light-blue/20 hover:bg-[#0c0c16]/75 transition-all duration-300"
                >
                  <div className="flex-shrink-0 mt-0.5">
                    {spec.icon}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display font-bold text-xs text-white tracking-wider">
                      {spec.title}
                    </span>
                    <span className="font-sans text-[11px] text-gray-400 mt-1 font-light leading-relaxed">
                      {spec.description}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Fun Fact Counter / Stats Row */}
            <div className="grid grid-cols-3 gap-4 border-t border-gray-900 pt-6">
              <div className="text-center sm:text-left">
                <span className="font-display font-extrabold text-xl sm:text-2xl text-neon-cyan block">PS5 & PS4</span>
                <span className="font-mono text-[9px] text-gray-500 uppercase tracking-wider">Dual Generation Stations</span>
              </div>
              <div className="text-center sm:text-left">
                <span className="font-display font-extrabold text-xl sm:text-2xl text-neon-pink block">4K HDR</span>
                <span className="font-mono text-[9px] text-gray-500 uppercase tracking-wider">Lag-Free Displays</span>
              </div>
              <div className="text-center sm:text-left">
                <span className="font-display font-extrabold text-xl sm:text-2xl text-neon-purple block">WEEKLY</span>
                <span className="font-mono text-[9px] text-gray-500 uppercase tracking-wider">Tournaments Played</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
