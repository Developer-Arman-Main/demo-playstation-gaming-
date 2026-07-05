/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  delay: number;
  duration: number;
}

interface PSSymbol {
  id: number;
  type: "▲" | "■" | "●" | "✖";
  color: string;
  x: number;
  y: number;
  scale: number;
  rotate: number;
  duration: number;
  delay: number;
}

export default function BackgroundGlow() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [symbols, setSymbols] = useState<PSSymbol[]>([]);

  useEffect(() => {
    // Generate static-dynamic particles
    const colors = ["rgba(0, 112, 209, 0.4)", "rgba(255, 0, 127, 0.4)", "rgba(157, 78, 221, 0.4)", "rgba(0, 240, 255, 0.4)"];
    const generatedParticles: Particle[] = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 5,
      duration: Math.random() * 10 + 10,
    }));
    setParticles(generatedParticles);

    // Generate PlayStation floating symbols
    const psTypes: ("▲" | "■" | "●" | "✖")[] = ["▲", "■", "●", "✖"];
    const symbolColors = [
      "text-neon-cyan", // Cross / O
      "text-neon-pink",   // Triangle
      "text-neon-blue",   // Square
      "text-neon-purple", // Circle
    ];
    const generatedSymbols: PSSymbol[] = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      type: psTypes[Math.floor(Math.random() * psTypes.length)],
      color: symbolColors[Math.floor(Math.random() * symbolColors.length)],
      x: Math.random() * 90 + 5,
      y: Math.random() * 85 + 10,
      scale: Math.random() * 0.8 + 0.6,
      rotate: Math.random() * 360,
      duration: Math.random() * 20 + 20,
      delay: Math.random() * -10, // Start instantly with negative delay
    }));
    setSymbols(generatedSymbols);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-[#020204]">
      {/* 1. Neon Grid Base */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(rgba(18,18,34,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(18,18,34,0.1)_1px,transparent_1px)] bg-[size:40px_40px] opacity-25"
        style={{
          backgroundImage: `
            linear-gradient(0deg, rgba(0, 112, 209, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 112, 209, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
          transform: "perspective(1000px) rotateX(60deg) translateY(-30%) scale(1.5)",
          transformOrigin: "top center",
          animation: "grid-move 20s linear infinite",
        }}
      />

      {/* 2. Cyberpunk Laser Sweep / Beam Lines */}
      <div className="absolute top-0 left-0 w-full h-[600px] pointer-events-none opacity-20">
        <div className="absolute w-[300%] h-[2px] bg-gradient-to-r from-transparent via-ps-light-blue to-transparent top-1/4 left-1/2 -translate-x-1/2 animate-laser-sweep" />
        <div className="absolute w-[300%] h-[2px] bg-gradient-to-r from-transparent via-neon-pink to-transparent top-2/4 left-1/2 -translate-x-1/2 animate-laser-sweep [animation-delay:2s]" />
      </div>

      {/* 3. Ambient LED Wall Glows (Large blurred colors in corners) */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-ps-light-blue/10 blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-neon-pink/10 blur-[150px]" />
      <div className="absolute top-[40%] right-[10%] w-[40vw] h-[40vw] rounded-full bg-neon-purple/10 blur-[130px]" />
      <div className="absolute bottom-[30%] left-[5%] w-[45vw] h-[45vw] rounded-full bg-neon-cyan/5 blur-[110px]" />

      {/* 4. CRT Scanlines & Screen Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.15)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[size:100%_4px,3px_100%] z-20 pointer-events-none opacity-30" />

      {/* 5. Glowing Micro Particles */}
      <div className="absolute inset-0 z-5">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              backgroundColor: particle.color,
              filter: "blur(1px)",
              opacity: Math.random() * 0.4 + 0.3,
              animation: `pulse ${Math.random() * 3 + 2}s ease-in-out infinite alternate`,
            }}
          />
        ))}
      </div>

      {/* 6. Floating PlayStation Symbols */}
      <div className="absolute inset-0 z-10 overflow-hidden">
        {symbols.map((sym) => (
          <div
            key={sym.id}
            className={`absolute font-display font-black text-2xl select-none ${sym.color} opacity-[0.18] pointer-events-none`}
            style={{
              left: `${sym.x}%`,
              top: `${sym.y}%`,
              transform: `scale(${sym.scale}) rotate(${sym.rotate}deg)`,
              animation: `float-and-spin ${sym.duration}s linear infinite`,
              animationDelay: `${sym.delay}s`,
            }}
          >
            {sym.type}
          </div>
        ))}
      </div>

      {/* Custom Keyframe Styles to add via scoped stylesheet */}
      <style>{`
        @keyframes float-and-spin {
          0% {
            transform: translateY(120vh) rotate(0deg) scale(var(--scale, 1));
            opacity: 0;
          }
          5% {
            opacity: 0.18;
          }
          90% {
            opacity: 0.18;
          }
          100% {
            transform: translateY(-20vh) rotate(360deg) scale(var(--scale, 1));
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
