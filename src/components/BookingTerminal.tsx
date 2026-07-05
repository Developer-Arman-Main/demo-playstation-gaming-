/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Terminal, Gamepad2, Calendar, Phone, User, Clock, Users, ShieldAlert, CheckCircle, RotateCcw } from "lucide-react";
import { BookingFormData } from "../types";

export default function BookingTerminal() {
  const [formData, setFormData] = useState<BookingFormData>({
    name: "",
    phone: "",
    date: new Date().toISOString().split("T")[0],
    time: "14:00",
    console: "PS5 SOLO",
    players: 1,
    duration: "1 Hour",
    paymentMethod: "CASH AT STORE",
  });

  const [receipt, setReceipt] = useState<BookingFormData | null>(null);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "SECURE TOHANA COLD-TUNNEL: CONNECTED",
    "ENTER USER SPECS INTO TERMINAL MODULE..."
  ]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "players" ? parseInt(value) : value,
    }));
  };

  const handleConsoleSelect = (consoleType: BookingFormData["console"]) => {
    setFormData((prev) => ({ ...prev, console: consoleType }));
    setTerminalLogs((prev) => [
      ...prev.slice(-3),
      `ALLOCATING SYSTEM SPEC: ${consoleType}`
    ]);
  };

  const handlePaymentSelect = (method: BookingFormData["paymentMethod"]) => {
    setFormData((prev) => ({ ...prev, paymentMethod: method }));
    setTerminalLogs((prev) => [
      ...prev.slice(-3),
      `PAYMENT METHOD SPECIFIED: ${method}`
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validations
    if (!formData.name.trim()) {
      alert("PLEASE INPUT USERNAME CORRESPONDING TO THE SPEC.");
      return;
    }
    if (!formData.phone.trim()) {
      alert("PLEASE SPECIFY CONTACT SIGNAL CODES.");
      return;
    }

    setTerminalLogs((prev) => [
      ...prev,
      "INITIATING BOOKING HANDSHAKE...",
      "SYNCHRONIZING TIME QUANTUMS...",
      "SYSTEM DECLARED SUCCESSFUL DEPLOYMENT!"
    ]);

    setReceipt(formData);
  };

  const resetTerminal = () => {
    setReceipt(null);
    setFormData({
      name: "",
      phone: "",
      date: new Date().toISOString().split("T")[0],
      time: "14:00",
      console: "PS5 SOLO",
      players: 1,
      duration: "1 Hour",
      paymentMethod: "CASH AT STORE",
    });
    setTerminalLogs([
      "SECURE TOHANA COLD-TUNNEL: RESET COMPLETED",
      "ENTER NEW USER SPECS..."
    ]);
  };

  return (
    <section id="book" className="relative py-20 border-t border-gray-900 bg-[#020205]/40">
      
      {/* Background Neon Lasers */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-neon-cyan/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-pink/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-extrabold text-xs tracking-widest text-neon-cyan uppercase mb-3">
            // TERMINAL RESERVATIONS
          </h2>
          <h3 className="font-display font-black text-3xl sm:text-4xl text-white tracking-widest uppercase">
            SECURE YOUR <span className="text-neon-pink">GAMING</span> TERMINAL
          </h3>
          <p className="font-mono text-[9px] text-gray-500 tracking-wider mt-2 uppercase">
            Interactive Play booking desk • Instant allocation simulations
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink mx-auto mt-4 rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto rounded-3xl glass neon-pink p-6 sm:p-8 relative overflow-hidden">
          
          {/* Grid line scanning animations in terminal */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-cyan/5 to-transparent h-[200%] w-full animate-scanline pointer-events-none z-0" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
            
            {/* Left Side: Simulation Logs / System Meta */}
            <div className="lg:col-span-4 space-y-6 text-left">
              
              {/* Monospace System Header */}
              <div className="bg-[#050508] p-4 rounded-xl border border-gray-800 font-mono">
                <div className="flex items-center space-x-2 text-neon-cyan mb-2">
                  <Terminal className="w-4 h-4 animate-pulse" />
                  <span className="text-[10px] font-bold tracking-widest uppercase">CONTROL TERMINAL 01</span>
                </div>
                <div className="space-y-1 text-[9px] text-gray-500 leading-normal">
                  <p>SYSTEM: ONLINE</p>
                  <p>HOST: TOHANA_SYS_01</p>
                  <p>COORD: 29.70° N, 75.90° E</p>
                </div>
              </div>

              {/* Console Option Selection Grid */}
              <div className="space-y-3">
                <label className="font-display font-bold text-[10px] tracking-widest text-gray-400 block uppercase">
                  CONSOLE MODULE TARGET
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {(["PS5 SOLO", "PS5 DUEL", "PS4 SOLO", "PS4 DUEL", "STEERING WHEEL RACING"] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleConsoleSelect(opt)}
                      className={`w-full text-left p-2.5 rounded-lg font-mono text-[10px] tracking-widest transition-all duration-300 border uppercase cursor-pointer flex items-center justify-between ${
                        formData.console === opt
                          ? "bg-ps-light-blue/20 border-ps-light-blue text-neon-cyan box-neon-blue"
                          : "bg-black/35 border-gray-800/80 text-gray-500 hover:text-gray-300 hover:border-gray-700"
                      }`}
                    >
                      <span>{opt}</span>
                      <Gamepad2 className={`w-3.5 h-3.5 ${formData.console === opt ? "text-neon-cyan animate-pulse" : "opacity-30"}`} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Monospace live diagnostics feed */}
              <div className="bg-[#050508] p-3 rounded-xl border border-gray-800 font-mono text-[8px] leading-relaxed text-neon-purple space-y-1 h-[80px] overflow-hidden flex flex-col justify-end">
                <p className="text-gray-600 border-b border-gray-900 pb-1 mb-1">// REALTIME DIAGNOSTIC FEED</p>
                {terminalLogs.map((log, idx) => (
                  <p key={idx}>&gt; {log}</p>
                ))}
              </div>

            </div>

            {/* Right Side: Active Input Form & Receipt Screen */}
            <div className="lg:col-span-8">
              
              {!receipt ? (
                /* Dynamic Reactive Form */
                <form onSubmit={handleSubmit} className="space-y-5 text-left">
                  
                  {/* Name + Phone Column */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-display font-bold text-[10px] text-gray-400 uppercase">
                        PILOT FULLNAME
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-3.5 w-4 h-4 text-neon-cyan/60" />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className="w-full terminal-input text-white font-sans text-xs rounded-xl p-3.5 pl-10 hover:border-gray-700 focus:border-ps-light-blue focus:outline-none transition-colors"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-display font-bold text-[10px] text-gray-400 uppercase">
                        COMMUNICATION PHONE
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-neon-cyan/60" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Contact phone number"
                          className="w-full terminal-input text-white font-sans text-xs rounded-xl p-3.5 pl-10 hover:border-gray-700 focus:border-ps-light-blue focus:outline-none transition-colors"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Date + Time Column */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-display font-bold text-[10px] text-gray-400 uppercase">
                        RESERVATION DATE
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3.5 top-3.5 w-4 h-4 text-neon-cyan/60" />
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          className="w-full terminal-input text-white font-mono text-xs rounded-xl p-3.5 pl-10 hover:border-gray-700 focus:border-ps-light-blue focus:outline-none transition-colors"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-display font-bold text-[10px] text-gray-400 uppercase">
                        TERMINAL COOLDOWN TIME
                      </label>
                      <div className="relative">
                        <Clock className="absolute left-3.5 top-3.5 w-4 h-4 text-neon-cyan/60" />
                        <input
                          type="time"
                          name="time"
                          value={formData.time}
                          onChange={handleChange}
                          className="w-full terminal-input text-white font-mono text-xs rounded-xl p-3.5 pl-10 hover:border-gray-700 focus:border-ps-light-blue focus:outline-none transition-colors"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Players Slider + Duration Dropdown */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <label className="font-display font-bold text-[10px] text-gray-400 uppercase">
                          PILOT COUNT
                        </label>
                        <span className="font-mono text-xs text-neon-cyan font-bold">{formData.players} / 4 Players</span>
                      </div>
                      <div className="flex items-center space-x-3 bg-[#05050a]/80 rounded-xl p-3.5 border border-gray-800">
                        <Users className="w-4 h-4 text-neon-cyan/60" />
                        <input
                          type="range"
                          name="players"
                          min="1"
                          max="4"
                          value={formData.players}
                          onChange={handleChange}
                          className="w-full h-1.5 bg-gray-900 rounded-lg appearance-none cursor-pointer accent-neon-cyan"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-display font-bold text-[10px] text-gray-400 uppercase">
                        STATION HOURS DURATION
                      </label>
                      <div className="relative">
                        <Clock className="absolute left-3.5 top-3.5 w-4 h-4 text-neon-cyan/60" />
                        <select
                          name="duration"
                          value={formData.duration}
                          onChange={handleChange}
                          className="w-full terminal-input text-white font-mono text-xs rounded-xl p-3.5 pl-10 hover:border-gray-700 focus:border-ps-light-blue focus:outline-none transition-colors appearance-none cursor-pointer"
                        >
                          <option value="30 Mins">30 Minutes</option>
                          <option value="1 Hour">1 Hour</option>
                          <option value="2 Hours">2 Hours</option>
                          <option value="3 Hours">3 Hours</option>
                          <option value="4+ Hours">4+ Hours Marathon</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Payment Method Selector */}
                  <div className="space-y-1.5">
                    <label className="font-display font-bold text-[10px] tracking-widest text-gray-400 block uppercase">
                      CREDIT SETTLEMENT FLOW
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => handlePaymentSelect("CASH AT STORE")}
                        className={`py-3.5 rounded-xl font-mono text-[10px] tracking-widest transition-all duration-300 border uppercase cursor-pointer ${
                          formData.paymentMethod === "CASH AT STORE"
                            ? "bg-neon-pink/15 border-neon-pink text-neon-pink box-neon-pink"
                            : "bg-black/35 border-gray-800/80 text-gray-500 hover:text-gray-300"
                        }`}
                      >
                        CASH AT LOUNGE
                      </button>
                      <button
                        type="button"
                        onClick={() => handlePaymentSelect("ONLINE ADVANCE")}
                        className={`py-3.5 rounded-xl font-mono text-[10px] tracking-widest transition-all duration-300 border uppercase cursor-pointer ${
                          formData.paymentMethod === "ONLINE ADVANCE"
                            ? "bg-neon-cyan/15 border-neon-cyan text-neon-cyan box-neon-cyan"
                            : "bg-black/35 border-gray-800/80 text-gray-500 hover:text-gray-300"
                        }`}
                      >
                        ONLINE INSTANT
                      </button>
                    </div>
                  </div>

                  {/* Submit Trigger Button */}
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl text-xs font-display font-black tracking-widest uppercase text-white bg-gradient-to-r from-ps-light-blue to-neon-purple border border-ps-light-blue/40 hover:border-neon-cyan box-neon-blue hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 mt-6 cursor-pointer"
                  >
                    TRANSMIT RESERVATION REQUEST
                  </button>

                </form>
              ) : (
                /* Glowing Cyber Terminal Receipt */
                <div className="bg-[#040409] border-2 border-neon-cyan/40 p-6 rounded-2xl relative text-left font-mono box-neon-cyan animate-pulse-glow">
                  
                  {/* Absolute badge */}
                  <span className="absolute top-4 right-4 bg-neon-cyan/20 border border-neon-cyan text-neon-cyan font-bold text-[8px] px-2.5 py-0.5 rounded tracking-widest uppercase">
                    SIMULATION DEMO OK
                  </span>

                  <div className="flex items-center space-x-2.5 text-neon-cyan mb-4">
                    <CheckCircle className="w-5 h-5" />
                    <h4 className="font-display font-bold text-sm tracking-widest uppercase">RESERVATION LOG TRANSMITTED</h4>
                  </div>

                  <p className="text-[10px] text-gray-400 mb-6 border-b border-gray-800 pb-4 leading-relaxed">
                    Our cyber terminal has processed your request successfully! This receipt represents a virtual simulation.
                  </p>

                  {/* Receipt Items Grid */}
                  <div className="grid grid-cols-2 gap-y-3.5 gap-x-4 text-xs border-b border-gray-800 pb-5 mb-5">
                    <div>
                      <span className="text-[8px] text-gray-500 uppercase block tracking-wider">PILOT TARGET</span>
                      <span className="text-white font-sans text-xs font-semibold">{receipt.name}</span>
                    </div>
                    <div>
                      <span className="text-[8px] text-gray-500 uppercase block tracking-wider">CONTACT SIGNAL</span>
                      <span className="text-white text-xs font-sans font-semibold">{receipt.phone}</span>
                    </div>
                    <div>
                      <span className="text-[8px] text-gray-500 uppercase block tracking-wider">TARGET SYSTEM</span>
                      <span className="text-neon-pink text-xs font-bold">{receipt.console}</span>
                    </div>
                    <div>
                      <span className="text-[8px] text-gray-500 uppercase block tracking-wider">TIME QUANTUM</span>
                      <span className="text-white text-xs font-bold">{receipt.date} @ {receipt.time}</span>
                    </div>
                    <div>
                      <span className="text-[8px] text-gray-500 uppercase block tracking-wider">DURATION UNITS</span>
                      <span className="text-white text-xs font-bold">{receipt.duration}</span>
                    </div>
                    <div>
                      <span className="text-[8px] text-gray-500 uppercase block tracking-wider">SETTLEMENT CHANNELS</span>
                      <span className="text-neon-cyan text-xs font-bold">{receipt.paymentMethod}</span>
                    </div>
                  </div>

                  {/* Mandatory Demo Information Notice */}
                  <div className="p-4 rounded-xl bg-neon-pink/10 border border-neon-pink/30 flex items-start space-x-3 text-left">
                    <ShieldAlert className="w-4 h-4 text-neon-pink flex-shrink-0 mt-0.5 animate-bounce" />
                    <div>
                      <p className="font-display font-black text-[9px] text-neon-pink tracking-widest uppercase">
                        DEMO ENVIRONMENT WARNING
                      </p>
                      <p className="text-[9px] text-gray-300 leading-normal mt-1 font-sans">
                        "This is a demo booking request. Real booking will be available in the final website."
                      </p>
                    </div>
                  </div>

                  {/* Reset Terminal button */}
                  <button
                    onClick={resetTerminal}
                    className="w-full py-3.5 rounded-xl text-[10px] font-display font-bold tracking-widest uppercase text-gray-400 hover:text-white bg-gray-900/30 border border-gray-800 hover:border-gray-700 mt-6 cursor-pointer flex items-center justify-center space-x-2"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>RESET TERMINAL</span>
                  </button>

                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
