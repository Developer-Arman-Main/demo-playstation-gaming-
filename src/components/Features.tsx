/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Cpu, Gamepad2, Compass, Tv, Zap, ShieldAlert, Sparkles, Navigation } from "lucide-react";

export default function Features() {
  const highlights = [
    {
      title: "FORCE FEEDBACK WHEELS",
      tag: "RACING PRO",
      desc: "Buckle up in our professional-grade bucket seat. Grab the interactive wheel, slam the responsive metal foot pedals, and feel every drift and collision as you race in Gran Turismo or Dirt on the big screen.",
      image: "/input_file_3.png",
      color: "border-neon-pink text-neon-pink bg-neon-pink/5",
    },
    {
      title: "PREMIUM MULTIPLAYER SQUADS",
      tag: "LED DUELS",
      desc: "Our custom gaming zones are designed for extreme couch-coop and friendly local duels. Cozy bean bags, dedicated screens, and instant plug-and-play haptic controller syncing make it easy.",
      image: "/input_file_4.png",
      color: "border-ps-light-blue text-neon-cyan bg-ps-light-blue/5",
    }
  ];

  return (
    <section id="features" className="relative py-20 border-t border-gray-900 bg-[#040408]/40">
      
      {/* Background neon dots */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-neon-pink/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-ps-light-blue/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-extrabold text-xs tracking-widest text-neon-pink uppercase mb-3">
            // TERMINAL FEATURES
          </h2>
          <h3 className="font-display font-black text-3xl sm:text-4xl text-white tracking-widest uppercase">
            HIGH-END <span className="text-neon-cyan">HARDWARE</span> SPECTACLES
          </h3>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-pink via-neon-purple to-neon-cyan mx-auto mt-4 rounded-full" />
        </div>

        {/* Feature Bento Block / Main Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {highlights.map((item, index) => {
            const containerClass = index === 0 ? "glass neon-pink" : "glass neon-cyan";
            return (
              <div 
                key={index}
                className={`rounded-2xl p-6 group transition-all duration-500 hover:-translate-y-1 relative overflow-hidden ${containerClass}`}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  
                  {/* Visual Image */}
                  <div className="md:col-span-5 relative rounded-xl overflow-hidden aspect-[4/3] md:aspect-[3/4] bg-black">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    
                    {/* Decorative Scan lines on image */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.15)_50%)] bg-[size:100%_4px] opacity-20" />
                  </div>

                  {/* Content */}
                  <div className="md:col-span-7 flex flex-col justify-center text-left">
                    <span className={`inline-block px-2.5 py-0.5 rounded text-[8px] font-mono tracking-widest font-extrabold border uppercase w-fit mb-3 ${item.color}`}>
                      {item.tag}
                    </span>
                    
                    <h4 className="font-display font-extrabold italic text-sm sm:text-base text-white tracking-widest mb-3">
                      {item.title}
                    </h4>
                  
                  <p className="font-sans text-[11px] sm:text-xs text-gray-400 font-light leading-relaxed">
                    {item.desc}
                  </p>

                  <div className="flex space-x-2 mt-4 text-[10px] font-mono text-neon-cyan/80">
                    <Zap className="w-3.5 h-3.5" />
                    <span>LAG-FREE COMPLETED • 4K ULTRA DISPLAY</span>
                  </div>
                </div>

              </div>
              
              {/* Decorative corner element */}
              <div className="absolute bottom-0 right-0 w-8 h-8 opacity-20 pointer-events-none">
                <svg viewBox="0 0 100 100" className="w-full h-full text-ps-light-blue fill-current">
                  <polygon points="100,0 100,100 0,100" />
                </svg>
              </div>
            </div>
            );
          })}
        </div>

        {/* Small features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
          
          <div className="p-5 rounded-xl bg-gray-950/40 border border-gray-900 text-left hover:border-neon-cyan/20 transition-all duration-300">
            <div className="w-9 h-9 rounded-lg bg-neon-cyan/10 border border-neon-cyan/20 flex items-center justify-center mb-4">
              <Gamepad2 className="w-5 h-5 text-neon-cyan" />
            </div>
            <h5 className="font-display font-bold text-xs text-white tracking-wider mb-2">PS5 & PS4 DUAL GEAR</h5>
            <p className="font-sans text-[11px] text-gray-400 font-light leading-relaxed">
              We cover active game catalogs for both consoles, complete with DualSense & DualShock controllers.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-gray-950/40 border border-gray-900 text-left hover:border-neon-pink/20 transition-all duration-300">
            <div className="w-9 h-9 rounded-lg bg-neon-pink/10 border border-neon-pink/20 flex items-center justify-center mb-4">
              <Tv className="w-5 h-5 text-neon-pink" />
            </div>
            <h5 className="font-display font-bold text-xs text-white tracking-wider mb-2">ULTRA-LOW LATENCY IPS</h5>
            <p className="font-sans text-[11px] text-gray-400 font-light leading-relaxed">
              Our professional gaming monitors and large-screen displays are calibrated to minimize lag.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-gray-950/40 border border-gray-900 text-left hover:border-neon-purple/20 transition-all duration-300">
            <div className="w-9 h-9 rounded-lg bg-neon-purple/10 border border-neon-purple/20 flex items-center justify-center mb-4">
              <Sparkles className="w-5 h-5 text-neon-purple" />
            </div>
            <h5 className="font-display font-bold text-xs text-white tracking-wider mb-2">COSMIC LIGHTING SENSORS</h5>
            <p className="font-sans text-[11px] text-gray-400 font-light leading-relaxed">
              Dimmable, interactive RGB panels dynamically matching the color grading of your current game.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-gray-950/40 border border-gray-900 text-left hover:border-ps-light-blue/20 transition-all duration-300">
            <div className="w-9 h-9 rounded-lg bg-ps-light-blue/10 border border-ps-light-blue/20 flex items-center justify-center mb-4">
              <Compass className="w-5 h-5 text-ps-light-blue" />
            </div>
            <h5 className="font-display font-bold text-xs text-white tracking-wider mb-2">COMMUNITY TOURNAMENTS</h5>
            <p className="font-sans text-[11px] text-gray-400 font-light leading-relaxed">
              Join Tohana's exclusive leaderboard battles. Participate in weekly solo or squad FIFA/Tekken events.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
