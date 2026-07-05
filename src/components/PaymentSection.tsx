/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { CreditCard, Landmark, Store, QrCode, ShieldCheck, HelpCircle, CheckCircle, Smartphone } from "lucide-react";

export default function PaymentSection() {
  const [selectedMethod, setSelectedMethod] = useState<"store" | "online">("store");

  return (
    <section id="payment" className="relative py-20 border-t border-gray-900">
      
      {/* Background neon glows */}
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-neon-purple/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-extrabold text-xs tracking-widest text-neon-cyan uppercase mb-3">
            // PAYMENT CHANNELS
          </h2>
          <h3 className="font-display font-black text-3xl sm:text-4xl text-white tracking-widest uppercase">
            CHOOSE YOUR <span className="text-neon-pink">SETTLEMENT</span> FLOW
          </h3>
          <p className="font-mono text-[9px] text-gray-500 tracking-wider mt-2 uppercase">
            Flexible settlement options • Store check-in procedures
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink mx-auto mt-4 rounded-full" />
        </div>

        <div className="max-w-3xl mx-auto">
          
          {/* Dual Payment Selector Header */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <button
              onClick={() => setSelectedMethod("store")}
              className={`p-5 rounded-2xl border transition-all duration-300 flex flex-col items-center justify-center text-center cursor-pointer relative overflow-hidden ${
                selectedMethod === "store"
                  ? "bg-neon-pink/15 border-neon-pink text-white box-neon-pink scale-[1.02]"
                  : "bg-black/35 border-gray-800 text-gray-500 hover:text-gray-300 hover:border-gray-700"
              }`}
            >
              <Store className={`w-6 h-6 mb-3 ${selectedMethod === "store" ? "text-neon-pink animate-pulse" : ""}`} />
              <span className="font-display font-extrabold text-[11px] tracking-widest uppercase block">
                PAY AT STORE COUNTER
              </span>
              <span className="font-mono text-[8px] text-gray-400 mt-1 uppercase tracking-wider">
                Cash or Store UPI QR
              </span>
            </button>

            <button
              onClick={() => setSelectedMethod("online")}
              className={`p-5 rounded-2xl border transition-all duration-300 flex flex-col items-center justify-center text-center cursor-pointer relative overflow-hidden ${
                selectedMethod === "online"
                  ? "bg-neon-cyan/15 border-neon-cyan text-white box-neon-cyan scale-[1.02]"
                  : "bg-black/35 border-gray-800 text-gray-500 hover:text-gray-300 hover:border-gray-700"
              }`}
            >
              <Smartphone className={`w-6 h-6 mb-3 ${selectedMethod === "online" ? "text-neon-cyan animate-pulse" : ""}`} />
              <span className="font-display font-extrabold text-[11px] tracking-widest uppercase block">
                ONLINE ADVANCE UPI
              </span>
              <span className="font-mono text-[8px] text-gray-400 mt-1 uppercase tracking-wider">
                Simulated Instant Check-in
              </span>
            </button>
          </div>

          {/* Interactive Card details display */}
          <div className={`rounded-2xl p-6 transition-all duration-500 text-left min-h-[300px] flex flex-col justify-between glass ${selectedMethod === "store" ? "neon-pink" : "neon-cyan"}`}>
            
            {selectedMethod === "store" ? (
              /* Pay at Store Method details */
              <div className="space-y-6">
                <div>
                  <h4 className="font-display font-extrabold text-sm text-white tracking-wider mb-2 flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-pink animate-pulse" />
                    <span>STORE COUNTER CHECK-IN PROCEDURES</span>
                  </h4>
                  <p className="font-sans text-xs text-gray-300 font-light leading-relaxed">
                    Choose this option to settle your rental dues directly at our Tohana gaming lounge counter. Ideal for casual, spontaneous multiplayer matches and squad turnouts!
                  </p>
                </div>

                {/* Steps List */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-black/40 border border-gray-900 text-left">
                    <span className="font-mono text-[9px] text-neon-pink font-bold uppercase tracking-wider">01. BOOK SLOT</span>
                    <h5 className="font-display font-bold text-[10px] text-white tracking-wide mt-1.5 mb-1">RESERVE VIA TERMINAL</h5>
                    <p className="font-sans text-[10px] text-gray-400 font-light leading-normal">
                      Set your date, console, and duration goals using our futuristic booking terminal above.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-black/40 border border-gray-900 text-left">
                    <span className="font-mono text-[9px] text-neon-pink font-bold uppercase tracking-wider">02. ARRIVE EARLY</span>
                    <h5 className="font-display font-bold text-[10px] text-white tracking-wide mt-1.5 mb-1">10 MINUTE ARRIVAL</h5>
                    <p className="font-sans text-[10px] text-gray-400 font-light leading-normal">
                      Arrive 10 minutes early at Prabhakar Colony to ensure your designated console is initialized.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-black/40 border border-gray-900 text-left">
                    <span className="font-mono text-[9px] text-neon-pink font-bold uppercase tracking-wider">03. CASH & PLAY</span>
                    <h5 className="font-display font-bold text-[10px] text-white tracking-wide mt-1.5 mb-1">COUNTER CLEARANCE</h5>
                    <p className="font-sans text-[10px] text-gray-400 font-light leading-normal">
                      Settle via store cash or any UPI QR scanner directly at the billing desk and jump in!
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-[10px] font-mono text-gray-500 uppercase tracking-widest pt-4 border-t border-gray-900">
                  <CheckCircle className="w-3.5 h-3.5 text-neon-pink animate-pulse" />
                  <span>Verified Store Settlement • Available Daily 09:00 AM - 10:00 PM</span>
                </div>
              </div>
            ) : (
              /* Pay Online simulation details */
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  
                  {/* Left Column: text instructions */}
                  <div className="md:col-span-7 space-y-4">
                    <div>
                      <h4 className="font-display font-extrabold text-sm text-white tracking-wider mb-2 flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-pulse" />
                        <span>CYBER UPI / QR SETTLEMENT STREAM</span>
                      </h4>
                      <p className="font-sans text-xs text-gray-300 font-light leading-relaxed">
                        Online payment streamlines your check-in! Once active in our final production launch, players scan our direct merchant codes to register slot tokens automatically.
                      </p>
                    </div>

                    <ul className="space-y-2 font-sans text-xs text-gray-400 font-light">
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-3.5 h-3.5 text-neon-cyan flex-shrink-0" />
                        <span>Instant slot locks - bypassing high-occupancy wait times</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-3.5 h-3.5 text-neon-cyan flex-shrink-0" />
                        <span>Secured refund protection for cancelations</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-3.5 h-3.5 text-neon-cyan flex-shrink-0" />
                        <span>Exclusive online loyalty coupons and snack combo bundles</span>
                      </li>
                    </ul>
                  </div>

                  {/* Right Column: futuristic PlayStation symbol QR card mockup */}
                  <div className="md:col-span-5 flex flex-col items-center">
                    <div className="p-4 bg-black rounded-xl border border-neon-cyan/40 box-neon-cyan flex flex-col items-center justify-center text-center max-w-[200px]">
                      
                      {/* Stylized QR Box */}
                      <div className="p-2 bg-white rounded-lg aspect-square w-28 relative flex items-center justify-center">
                        {/* Fake futuristic QR with PS symbols inside */}
                        <div className="absolute inset-2 grid grid-cols-3 gap-1.5 bg-black p-1 rounded">
                          <span className="font-display font-bold text-neon-cyan text-[10px] text-center">▲</span>
                          <span className="font-display font-bold text-neon-pink text-[10px] text-center">■</span>
                          <span className="font-display font-bold text-neon-purple text-[10px] text-center">●</span>
                          <span className="font-display font-bold text-white text-[10px] text-center">✖</span>
                          <div className="bg-neon-cyan/20 rounded-sm" />
                          <span className="font-display font-bold text-neon-pink text-[10px] text-center">▲</span>
                          <span className="font-display font-bold text-neon-purple text-[10px] text-center">●</span>
                          <span className="font-display font-bold text-white text-[10px] text-center">✖</span>
                          <div className="bg-neon-pink/20 rounded-sm" />
                        </div>
                        {/* Micro QR lens outline overlay */}
                        <div className="absolute top-1 left-1 w-3 h-3 border-t-2 border-l-2 border-neon-pink" />
                        <div className="absolute top-1 right-1 w-3 h-3 border-t-2 border-r-2 border-neon-pink" />
                        <div className="absolute bottom-1 left-1 w-3 h-3 border-b-2 border-l-2 border-neon-pink" />
                        <div className="absolute bottom-1 right-1 w-3 h-3 border-b-2 border-r-2 border-neon-pink" />
                      </div>

                      <span className="font-mono text-[8px] text-gray-500 uppercase mt-3 tracking-widest block">
                        TOHANA PRE-ALPHA QR
                      </span>
                    </div>
                  </div>

                </div>

                <div className="p-3 rounded-lg bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan font-mono text-[9px] text-center leading-normal">
                  "DEMO WEBSITE LIMIT: Online checkout gateway is simulated. No real transactions will be processed."
                </div>
              </div>
            )}

            {/* Bottom Security Seals */}
            <div className="border-t border-gray-900 pt-4 flex flex-wrap justify-between items-center gap-4">
              <div className="flex items-center space-x-2 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4 text-neon-cyan" />
                <span>CYBER ENCRYPTION SIMULATOR v1.2</span>
              </div>
              <div className="flex space-x-1">
                <span className="w-1.5 h-1.5 rounded-full bg-ps-light-blue" />
                <span className="w-1.5 h-1.5 rounded-full bg-neon-purple" />
                <span className="w-1.5 h-1.5 rounded-full bg-neon-pink" />
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
