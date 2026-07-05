/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Compass, Instagram, MapPin, Clock, ArrowUp, Zap, HelpCircle } from "lucide-react";

interface FooterProps {
  onScrollToTop: () => void;
}

export default function Footer({ onScrollToTop }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const milestones = [
    { name: "Kakkar Hospital", dist: "Under 1 Minute Walk (Opposite Side)" },
    { name: "Prabhakar Colony Road", dist: "Direct Entrance Grid" },
    { name: "Tohana Bus Stand", dist: "5 Minutes Auto Drive" },
  ];

  return (
    <footer id="contact" className="relative bg-[#030307] border-t border-gray-900 pt-16 pb-8 text-left overflow-hidden">
      
      {/* Background glow shadow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[70vw] h-[200px] bg-ps-light-blue/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-gray-900">
          
          {/* Column 1: Brand details */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded bg-ps-light-blue flex items-center justify-center p-[1px] box-neon-blue">
                <span className="font-display font-black text-white text-xs">PS</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-white text-sm tracking-widest leading-none">PLAYSTATION</span>
                <span className="font-mono text-[8px] text-neon-pink tracking-widest mt-1">GAMING TOHANA</span>
              </div>
            </div>

            <p className="font-sans text-[11px] text-gray-400 font-light leading-relaxed max-w-sm">
              Tohana's premier gaming sanctuary offering next-generation PS5 & PS4 setups, force-feedback racing wheel pod simulators, ice-cold energy beverages, and competitive tournaments. Settle in and unleash your competitive potential!
            </p>

            {/* Social handles */}
            <div className="pt-2 flex items-center space-x-3">
              <a
                href="https://www.instagram.com/playstation_gaming10"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-lg bg-gray-900/50 border border-gray-800 hover:border-neon-pink/40 text-gray-400 hover:text-white transition-all text-[11px] font-mono tracking-wider cursor-pointer"
              >
                <Instagram className="w-3.5 h-3.5 text-neon-pink" />
                <span>@playstation_gaming10</span>
              </a>
            </div>
          </div>

          {/* Column 2: Exact Location Landmarks */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display font-extrabold text-[11px] text-white tracking-widest uppercase flex items-center space-x-1.5">
              <MapPin className="w-3.5 h-3.5 text-neon-cyan animate-pulse" />
              <span>STATION ADDRESS</span>
            </h4>
            
            <div className="space-y-1 text-xs">
              <p className="font-sans text-gray-200 font-medium text-xs leading-relaxed">
                📍 Prabhakar Colony, Near Kakkar Hospital, Tohana, Haryana, India
              </p>
            </div>

            {/* Landmarks Navigation Aid */}
            <div className="glass neon-cyan p-3 rounded-xl space-y-2">
              <span className="font-mono text-[8px] text-gray-500 uppercase block tracking-wider">// LOCAL DIRECTION LANDMARKS</span>
              <div className="space-y-1.5">
                {milestones.map((m, idx) => (
                  <div key={idx} className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-gray-400 flex items-center space-x-1">
                      <span className="w-1 h-1 rounded-full bg-neon-pink" />
                      <span>{m.name}</span>
                    </span>
                    <span className="text-neon-cyan text-[9px] font-bold">{m.dist}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Column 3: Hours & Demo declarations */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display font-extrabold text-[11px] text-white tracking-widest uppercase flex items-center space-x-1.5">
              <Clock className="w-3.5 h-3.5 text-neon-purple" />
              <span>GATEWAY TIMINGS</span>
            </h4>
            
            <div className="space-y-2 text-[10px] font-mono leading-relaxed text-gray-400">
              <div className="flex justify-between border-b border-gray-900 pb-1">
                <span>MONDAY - SUNDAY</span>
                <span className="text-neon-cyan font-bold">09:00 AM - 10:00 PM</span>
              </div>
              <div className="flex justify-between border-b border-gray-900 pb-1">
                <span>COMPETITIVE HOURS</span>
                <span className="text-white font-bold">12:00 PM - 08:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>WEEKLY TOURNAMENTS</span>
                <span className="text-neon-pink font-bold">SUNDAY EVENINGS</span>
              </div>
            </div>

            {/* Quick Back to Top trigger */}
            <button
              onClick={onScrollToTop}
              className="mt-4 px-4 py-2 rounded-lg text-[9px] font-display font-bold tracking-widest text-gray-400 hover:text-white border border-gray-800 hover:border-gray-700 transition-colors uppercase w-full flex items-center justify-center space-x-1.5 cursor-pointer bg-black/20"
            >
              <ArrowUp className="w-3 h-3 text-neon-cyan" />
              <span>SCROLL TO TOP</span>
            </button>
          </div>

        </div>

        {/* Bottom Credits & Legal warning bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-1">
            <p className="font-mono text-[9px] text-gray-500 uppercase tracking-widest">
              &copy; {currentYear} PLAYSTATION GAMING TOHANA. ALL SIMULATION RIGHTS RESERVED.
            </p>
            <div className="flex items-center space-x-1.5 text-[8px] font-mono text-neon-pink uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5" />
              <span>DEMO WEBPAGE PLATFORM • TOHANA, HARYANA</span>
            </div>
          </div>

          {/* Core Demo Warning banner requested */}
          <div className="px-3.5 py-1.5 rounded-lg bg-red-950/25 border border-red-900 text-[8px] font-mono text-red-400 uppercase max-w-sm text-center md:text-right leading-relaxed tracking-wider">
            🚨 SPECIFICATION: This is a DEMO WEBSITE ONLY. No phone number, email address, database modules, or real payment systems are integrated.
          </div>

        </div>

      </div>
    </footer>
  );
}
