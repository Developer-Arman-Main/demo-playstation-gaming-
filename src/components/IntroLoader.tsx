/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import { Gamepad2, Cpu, Zap, Wifi } from "lucide-react";

interface IntroLoaderProps {
  onComplete: () => void;
}

export default function IntroLoader({ onComplete }: IntroLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [bootStep, setBootStep] = useState(0);
  const [isFading, setIsFading] = useState(false);

  const bootLogs = [
    "ACQUIRING COLD CORE CONNECTIONS...",
    "POWERING DUALSENSE HAPTIC ENGINES...",
    "STABILIZING TOHANA LIQUID METAL FLOW...",
    "MAPPED NEON LED CHANNELS: ACTIVE",
    "BOOTING PLAYSTATION GAMING ZONE..."
  ];

  useEffect(() => {
    // Increment loading progress smoothly
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        // Random increments for authentic feel
        const inc = Math.floor(Math.random() * 8) + 3;
        return Math.min(prev + inc, 100);
      });
    }, 120);

    return () => clearInterval(progressInterval);
  }, []);

  useEffect(() => {
    // Map progress percentages to log steps
    if (progress < 25) setBootStep(0);
    else if (progress < 50) setBootStep(1);
    else if (progress < 70) setBootStep(2);
    else if (progress < 90) setBootStep(3);
    else setBootStep(4);

    // Auto fade-out when progress reaches 100
    if (progress === 100) {
      const delayTimeout = setTimeout(() => {
        setIsFading(true);
        const completeTimeout = setTimeout(() => {
          onComplete();
        }, 800); // match transition duration
        return () => clearTimeout(completeTimeout);
      }, 600);
      return () => clearTimeout(delayTimeout);
    }
  }, [progress, onComplete]);

  const handleSkip = () => {
    setIsFading(true);
    setTimeout(() => {
      onComplete();
    }, 500);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030306] select-none transition-all duration-1000 ${
        isFading ? "opacity-0 scale-105 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,112,209,0.15)_0%,transparent_70%)] animate-pulse" />
      
      {/* Smoke overlay (simulated with large blurred glowing blobs) */}
      <div className="absolute -top-1/4 -left-1/4 w-[70vw] h-[70vw] bg-neon-purple/5 blur-[120px] rounded-full animate-pulse [animation-duration:6s]" />
      <div className="absolute -bottom-1/4 -right-1/4 w-[70vw] h-[70vw] bg-neon-pink/5 blur-[120px] rounded-full animate-pulse [animation-duration:8s]" />

      {/* Main Terminal Frame */}
      <div className="w-[90%] max-w-lg p-8 rounded-2xl glass-panel relative border border-ps-light-blue/20 box-neon-blue flex flex-col items-center justify-center">
        {/* Decorative corner brackets */}
        <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-neon-cyan opacity-60" />
        <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-neon-cyan opacity-60" />
        <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-neon-cyan opacity-60" />
        <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-neon-cyan opacity-60" />

        {/* Console Boot PlayStation Symbols Animation */}
        <div className="flex space-x-6 mb-6 text-xl font-display font-bold">
          <span className="text-neon-cyan animate-bounce [animation-delay:0s]">▲</span>
          <span className="text-neon-pink animate-bounce [animation-delay:0.15s]">■</span>
          <span className="text-neon-purple animate-bounce [animation-delay:0.3s]">●</span>
          <span className="text-neon-blue animate-bounce [animation-delay:0.45s]">✖</span>
        </div>

        {/* 3D-Like Glowing Controller SVG & Wireframe Startup Animation */}
        <div className="relative w-44 h-44 flex items-center justify-center mb-8">
          {/* Pulsing rings in background */}
          <div className="absolute inset-0 border border-ps-light-blue/20 rounded-full animate-ping [animation-duration:2.5s]" />
          <div className="absolute inset-4 border border-neon-pink/10 rounded-full animate-pulse [animation-duration:1.5s]" />
          
          {/* DualSense Controller SVG with Neon glow lightbar */}
          <svg
            className="w-32 h-32 text-gray-400 drop-shadow-[0_0_20px_rgba(0,112,209,0.5)] animate-pulse"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          >
            {/* Outline of PlayStation Controller */}
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.5 5.5C18 5.5 20 7.5 20 10c0 3-1.5 6-3.5 7.5S13.5 19 12 19s-3-.5-4.5-1.5S4 13 4 10c0-2.5 2-4.5 4.5-4.5h7z"
            />
            {/* Grip wings */}
            <path d="M5.5 12c-1 3-1.5 6-.5 8.5C5.5 21 6.5 21 7 20s1-3 1.5-5" strokeLinecap="round" />
            <path d="M18.5 12c1 3 1.5 6 .5 8.5C18.5 21 17.5 21 17 20s-1-3-1.5-5" strokeLinecap="round" />
            
            {/* Neon Glowing Touchpad / Lightbar Area */}
            <path d="M9 7.5h6v2.5H9z" fill="rgba(0, 240, 255, 0.2)" stroke="#00f0ff" strokeWidth="1.5" className="animate-pulse" />
            
            {/* D-Pad */}
            <path d="M7 10h2M8 9v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            
            {/* Action Buttons (Triangle, Circle, Cross, Square) */}
            <circle cx="16" cy="9.5" r="0.8" fill="#ff007f" />
            <circle cx="17" cy="10.5" r="0.8" fill="#9d4edd" />
            <circle cx="15" cy="10.5" r="0.8" fill="#00f0ff" />
            <circle cx="16" cy="11.5" r="0.8" fill="#0070d1" />

            {/* Left Analog Stick */}
            <circle cx="10" cy="13.5" r="1.5" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="10" cy="13.5" r="0.5" fill="currentColor" />
            
            {/* Right Analog Stick */}
            <circle cx="14" cy="13.5" r="1.5" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="14" cy="13.5" r="0.5" fill="currentColor" />
          </svg>

          {/* Controller Glow bar syncing */}
          <div className="absolute top-[52px] w-[50px] h-[3px] bg-gradient-to-r from-neon-cyan via-ps-light-blue to-neon-cyan rounded-full animate-pulse box-neon-cyan" />
        </div>

        {/* Title */}
        <h2 className="text-2xl font-display font-extrabold tracking-widest text-white mb-2 text-neon-blue">
          PLAYSTATION <span className="text-neon-pink">GAMING</span>
        </h2>
        <div className="flex items-center space-x-2 text-xs font-mono text-neon-cyan/80 tracking-widest mb-6">
          <Cpu className="w-3.5 h-3.5 animate-spin" />
          <span>TOHANA CORE MATRIX v1.0.0</span>
        </div>

        {/* Progress Logs */}
        <div className="w-full bg-[#07070d] rounded-lg p-3 border border-gray-800 font-mono text-[10px] leading-relaxed text-left h-[48px] overflow-hidden mb-6 flex flex-col justify-center">
          <div className="text-neon-purple font-semibold animate-pulse">
            &gt; {bootLogs[bootStep]}
          </div>
          <div className="text-gray-500 flex justify-between mt-1">
            <span>MEM_CHECK: OK</span>
            <span>SYSTEM_READY: {progress}%</span>
          </div>
        </div>

        {/* RGB Loading Bar Container */}
        <div className="w-full bg-gray-900 h-2.5 rounded-full overflow-hidden relative border border-gray-800 mb-6">
          <div
            className="h-full bg-gradient-to-r from-ps-light-blue via-neon-purple to-neon-pink transition-all duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
          {/* Moving shine reflection on bar */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent w-2/3 h-full animate-laser-sweep" />
        </div>

        {/* Bypass / Manual Enter button */}
        <button
          onClick={handleSkip}
          className="px-6 py-2 rounded-xl text-xs font-display font-bold tracking-widest uppercase transition-all duration-300 relative overflow-hidden text-white/80 bg-gradient-to-r from-ps-light-blue/20 to-neon-purple/20 border border-ps-light-blue/40 hover:border-neon-cyan hover:text-white box-neon-blue hover:scale-105 active:scale-95 group cursor-pointer"
        >
          <span className="relative z-10 flex items-center space-x-2">
            <Zap className="w-3.5 h-3.5 text-neon-cyan group-hover:animate-bounce" />
            <span>ENTER ARENA</span>
          </span>
          <span className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 bg-gradient-to-r from-ps-light-blue/30 to-neon-pink/30" />
        </button>
      </div>

      {/* Footer copyright */}
      <div className="absolute bottom-6 font-mono text-[10px] text-gray-600 uppercase tracking-widest flex items-center space-x-2">
        <Wifi className="w-3 h-3 text-neon-cyan" />
        <span>Tohana, Haryana • High-End Lounge Experience</span>
      </div>
    </div>
  );
}
