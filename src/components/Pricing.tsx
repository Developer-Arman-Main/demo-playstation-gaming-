/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { DollarSign, Clock, Users, Flame, Info, CheckCircle, ZoomIn } from "lucide-react";

export default function Pricing() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [zoomMenu, setZoomMenu] = useState(false);

  const rates = [
    {
      id: "ps5-solo",
      title: "PS5 EXPERIENCE",
      console: "PlayStation 5",
      type: "SOLO PLAY",
      rates: [
        { duration: "1 Hour", price: 90 },
        { duration: "30 Mins", price: 60 },
      ],
      features: [
        "1x DualSense Controller",
        "Full PS5 Game Catalog",
        "4K Ultra HD Display",
        "Comfortable Bean Bag Seat",
      ],
      color: "glass neon-cyan text-cyan-400",
      badge: "Premium",
      badgeColor: "text-cyan-400 border-cyan-900",
    },
    {
      id: "ps5-duel",
      title: "PS5 DUEL",
      console: "PlayStation 5",
      type: "VS / CO-OP DUEL",
      rates: [
        { duration: "1 Hour", price: 160 },
      ],
      features: [
        "2x DualSense Controllers",
        "Head-to-Head Multiplayer",
        "Ultimate Split-Screen Play",
        "Dual Bean Bag Station",
      ],
      color: "glass neon-pink text-pink-400",
      badge: "Ultimate Duels",
      badgeColor: "text-pink-400 border-pink-900",
    },
    {
      id: "ps4-solo",
      title: "PS4 CLASSIC",
      console: "PlayStation 4 Pro",
      type: "SOLO PLAY",
      rates: [
        { duration: "1 Hour", price: 80 },
        { duration: "30 Mins", price: 50 },
      ],
      features: [
        "1x DualShock Controller",
        "Classic PS4 Library",
        "High-Speed Response IPS",
        "Cozy Sitting Area",
      ],
      color: "glass neon-purple text-purple-400",
      badge: "Classic",
      badgeColor: "text-purple-400 border-purple-900",
    },
    {
      id: "ps4-duel",
      title: "PS4 DUEL",
      console: "PlayStation 4 Pro",
      type: "VS / CO-OP DUEL",
      rates: [
        { duration: "1 Hour", price: 150 },
      ],
      features: [
        "2x DualShock Controllers",
        "Co-Op Multiplayer Support",
        "Classic Split-Screen Fights",
        "Dual Cozy Bean Bags",
      ],
      color: "glass neon-cyan text-cyan-400",
      badge: "Multiplayer",
      badgeColor: "text-cyan-400 border-cyan-900",
    }
  ];

  return (
    <section id="pricing" className="relative py-20 border-t border-gray-900">
      
      {/* Background neon glows */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-neon-purple/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-neon-cyan/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-extrabold text-xs tracking-widest text-neon-cyan uppercase mb-3">
            // LOUNGE BILLING SYSTEM
          </h2>
          <h3 className="font-display font-black text-3xl sm:text-4xl text-white tracking-widest uppercase">
            CHOOSE YOUR <span className="text-neon-pink">STATION</span> RENTAL
          </h3>
          <p className="font-mono text-[9px] text-gray-500 tracking-wider mt-2 uppercase">
            No Hidden Fees • Premium Equipment Included
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Block: Digital Cards Grid */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {rates.map((plan) => {
                const isHovered = hoveredCard === plan.id;
                return (
                  <div
                    key={plan.id}
                    className={`rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between relative overflow-hidden cursor-pointer ${plan.color} ${
                      isHovered ? "scale-[1.03]" : ""
                    }`}
                    onMouseEnter={() => setHoveredCard(plan.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    {/* Ribbon header if exists */}
                    {plan.badge && (
                      <span className={`absolute top-3 right-3 pricing-badge ${plan.badgeColor}`}>
                        {plan.badge}
                      </span>
                    )}

                    <div className="text-left">
                      {/* Console / Type */}
                      <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest">
                        {plan.console}
                      </span>
                      <h4 className="font-display font-black italic text-lg text-white tracking-widest mt-1">
                        {plan.title}
                      </h4>
                      <p className="font-mono text-[8px] text-gray-400 tracking-widest mt-0.5 mb-6 uppercase">
                        {plan.type}
                      </p>

                      {/* Main Price Rates */}
                      <div className="space-y-3 mb-6 bg-black/35 rounded-xl p-3.5 border border-gray-900/80">
                        {plan.rates.map((rate, idx) => (
                          <div key={idx} className="flex justify-between items-center font-mono">
                            <span className="text-xs text-gray-400 flex items-center space-x-1.5">
                              <Clock className="w-3 h-3 text-neon-cyan" />
                              <span>{rate.duration}</span>
                            </span>
                            <span className="text-sm font-extrabold text-white">
                              ₹{rate.price}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Features List */}
                      <ul className="space-y-2 mb-6">
                        {plan.features.map((feat, idx) => (
                          <li key={idx} className="flex items-center space-x-2 text-left">
                            <CheckCircle className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
                            <span className="font-sans text-[11px] text-gray-300 font-light">
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Book trigger indication */}
                    <div className="border-t border-gray-900 pt-4 flex items-center justify-between">
                      <span className="font-mono text-[8px] text-gray-500 uppercase tracking-wider">
                        Available Instant Play
                      </span>
                      <span className="text-[10px] font-display font-bold tracking-widest uppercase hover:underline">
                        BOOK NOW &gt;
                      </span>
                    </div>

                  </div>
                );
              })}
            </div>

            {/* Special Notice Bar */}
            <div className="mt-8 p-4 rounded-xl bg-gradient-to-r from-ps-blue/20 to-neon-purple/20 border border-ps-light-blue/30 flex items-center space-x-4 text-left box-neon-blue">
              <div className="w-8 h-8 rounded-full bg-ps-light-blue/20 flex items-center justify-center flex-shrink-0 border border-ps-light-blue/40">
                <Flame className="w-4 h-4 text-neon-cyan animate-pulse" />
              </div>
              <div>
                <h5 className="font-display font-extrabold text-xs text-white tracking-widest uppercase">
                  WEEKLY TOURNAMENTS AVAILABLE
                </h5>
                <p className="font-sans text-[11px] text-gray-400 mt-0.5">
                  We host weekly knockout tourneys (FIFA, Mortal Kombat, Tekken). Join other Tohana squads, prove your legacy, and win special cash rewards. Ask our game master at the store counter!
                </p>
              </div>
            </div>
          </div>

          {/* Right Block: Menu Photo Verification */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div className="rounded-2xl glass-panel p-5 border border-ps-light-blue/20 flex flex-col items-center text-center h-full justify-center relative group">
              <div className="absolute top-4 left-4 inline-flex items-center space-x-1.5 px-2 py-1 rounded bg-[#0d0c1b]/80 border border-neon-pink/40 text-[8px] font-mono text-neon-pink tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-neon-pink animate-pulse" />
                <span>STORE VERIFIED MENU</span>
              </div>

              {/* Physical placard display (input_file_2.png) */}
              <div 
                onClick={() => setZoomMenu(true)}
                className="relative overflow-hidden rounded-xl aspect-[3/4] w-full max-w-[240px] bg-black border border-gray-800 cursor-pointer shadow-2xl group mt-8 mb-4 hover:border-neon-cyan/40 transition-colors"
              >
                <img
                  src="/input_file_2.png"
                  alt="PlayStation Gaming Tohana physical rate card"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay indicating zoomability */}
                <div className="absolute inset-0 bg-black/45 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="px-4 py-2 rounded-lg bg-black/80 border border-neon-cyan/40 flex items-center space-x-1.5 box-neon-cyan">
                    <ZoomIn className="w-4 h-4 text-neon-cyan" />
                    <span className="font-display font-bold text-[10px] text-white tracking-wider">ZOOM PHYSICAL CARD</span>
                  </div>
                </div>
              </div>

              <h4 className="font-display font-bold text-sm text-white tracking-wider mb-1 mt-2">
                Physical Menu Backdrop
              </h4>
              <p className="font-mono text-[9px] text-gray-400 leading-relaxed max-w-[240px]">
                Shot directly at our Prabhakar Colony terminal. Red Bull, Coca-Cola, cold snacks & coffee are available for your intense gaming marathons!
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Full screen interactive Lightbox Modal for physical menu */}
      {zoomMenu && (
        <div 
          onClick={() => setZoomMenu(false)}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
        >
          <div className="relative max-w-lg w-full rounded-2xl glass-panel p-3 border border-ps-light-blue/40 box-neon-blue flex flex-col">
            <button 
              onClick={() => setZoomMenu(false)}
              className="absolute -top-12 right-2 text-white/80 hover:text-white font-mono text-xs tracking-widest uppercase cursor-pointer"
            >
              [ CLOSE X ]
            </button>
            <div className="overflow-hidden rounded-xl bg-black aspect-[3/4]">
              <img
                src="/input_file_2.png"
                alt="PlayStation Gaming Tohana physical menu placard"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-4 text-center">
              <p className="font-display font-bold text-xs text-white uppercase tracking-widest">
                VERIFIABLE PHYSICAL RATE CARD
              </p>
              <p className="font-sans text-[11px] text-gray-400 mt-1 font-light">
                📍 Location menu displaying rates in Prabhakar Colony, Tohana, Haryana.
              </p>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
