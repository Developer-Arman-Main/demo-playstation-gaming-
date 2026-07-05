/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Image, Shield, Sparkles, Filter, ZoomIn, X, Compass } from "lucide-react";

interface GalleryMedia {
  id: string;
  src: string;
  title: string;
  tag: string;
  category: "ambience" | "setup" | "storefront";
  description: string;
}

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<"all" | "ambience" | "setup" | "storefront">("all");
  const [selectedMedia, setSelectedMedia] = useState<GalleryMedia | null>(null);

  const galleryItems: GalleryMedia[] = [
    {
      id: "media-1",
      src: "/input_file_1.png",
      title: "Neon Red Ambience Zone",
      tag: "Main Lounge",
      category: "ambience",
      description: "Our core gaming zone features comfortable leather bean bags, deep crimson-red and neon blue LED backlight designs, and a custom-crafted physical PlayStation emblem backdrop on the wall.",
    },
    {
      id: "media-2",
      src: "/input_file_0.png",
      title: "PlayStation Storefront Entrance",
      tag: "Exterior Storefront",
      category: "storefront",
      description: "The unmistakable cyber storefront located at Prabhakar Colony, Tohana, Haryana. Adorned with high-resolution gaming graphics from Spider-Man 2, Grand Theft Auto V, and Avengers, welcoming competitive players daily.",
    },
    {
      id: "media-3",
      src: "/input_file_3.png",
      title: "Interactive Steering Wheel Racing Setup",
      tag: "Racing Pod",
      category: "setup",
      description: "Our professional racing seat rig includes interactive force-feedback driving wheels, dual pedals, and customized PlayStation geometric wallpaper backing, perfect for high-speed simulation play.",
    },
    {
      id: "media-4",
      src: "/input_file_4.png",
      title: "Squad Multiplayer Lounge",
      tag: "Co-op Area",
      category: "ambience",
      description: "Split-screen setup zone where squads can duel, socialize, and compete in standard head-to-head matches. Equipped with custom acoustic panels and wall graphics.",
    },
    {
      id: "media-5",
      src: "/input_file_2.png",
      title: "Verifiable Physical Menu & Refreshments",
      tag: "Cafe Menu",
      category: "setup",
      description: "Physical pricing placard as printed in the café. We offer ice-cold energy beverages (Red Bull, Coca-Cola) and snacks to fuel your lengthy competitive sessions.",
    },
  ];

  const filteredItems = activeFilter === "all" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="relative py-20 border-t border-gray-900 bg-[#020205]/60">
      
      {/* Background neon glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-neon-pink/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-extrabold text-xs tracking-widest text-neon-pink uppercase mb-3">
            // INTERACTIVE TOUR
          </h2>
          <h3 className="font-display font-black text-3xl sm:text-4xl text-white tracking-widest uppercase">
            EXPLORE THE <span className="text-neon-cyan">ARENA</span> GALLERY
          </h3>
          <p className="font-sans text-xs text-gray-400 mt-2 font-light">
            Real photos captured directly at Prabhakar Colony, Tohana, Haryana.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-pink via-neon-purple to-neon-cyan mx-auto mt-4 rounded-full" />
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          <div className="flex items-center space-x-1 px-3 py-1 bg-gray-900/40 border border-gray-800 rounded-lg text-[10px] font-mono text-gray-400 mr-2">
            <Filter className="w-3.5 h-3.5" />
            <span>FILTER BY ZONE:</span>
          </div>
          
          {(["all", "ambience", "setup", "storefront"] as const).map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-4 py-1.5 rounded-lg text-xs font-display font-bold tracking-widest uppercase transition-all duration-300 border cursor-pointer ${
                activeFilter === category
                  ? "bg-ps-light-blue/20 text-neon-cyan border-ps-light-blue box-neon-blue"
                  : "bg-transparent text-gray-400 border-gray-800 hover:text-white hover:border-gray-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Media Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => {
            const neonColors = ["glass neon-cyan", "glass neon-pink", "glass neon-purple"];
            const selectedColor = neonColors[index % neonColors.length];
            return (
              <div
                key={item.id}
                onClick={() => setSelectedMedia(item)}
                className={`rounded-2xl p-3 group transition-all duration-500 hover:-translate-y-1.5 cursor-pointer relative overflow-hidden flex flex-col justify-between ${selectedColor}`}
              >
                {/* Media Picture Frame */}
                <div className="relative overflow-hidden rounded-xl aspect-[4/3] bg-black mb-4">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Visual Glass overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  <div className="absolute inset-0 bg-ps-light-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Floating Expand Icon */}
                  <div className="absolute top-3 right-3 p-2 rounded-lg bg-black/75 backdrop-blur-md border border-gray-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ZoomIn className="w-3.5 h-3.5 text-neon-cyan" />
                  </div>

                  {/* Left corner tag */}
                  <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-[#0d0c1b]/80 border border-neon-pink/40 text-[7px] font-mono text-neon-pink tracking-widest uppercase font-bold">
                    {item.tag}
                  </span>
                </div>

                {/* Media description caption */}
                <div className="text-left px-1">
                  <h4 className="font-display font-extrabold italic text-xs text-white tracking-wider uppercase">
                    {item.title}
                  </h4>
                  <p className="font-sans text-[10px] text-gray-400 font-light mt-1.5 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                  
                  <div className="flex items-center space-x-1.5 text-[8px] font-mono text-neon-cyan/70 uppercase mt-3">
                    <Sparkles className="w-3 h-3" />
                    <span>PREMIUM EQUIPMENT RATED</span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Lightbox Modal */}
        {selectedMedia && (
          <div
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
            onClick={() => setSelectedMedia(null)}
          >
            <div
              className="relative max-w-2xl w-full rounded-2xl glass-panel p-3 border border-ps-light-blue/40 box-neon-blue flex flex-col cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedMedia(null)}
                className="absolute -top-12 right-2 text-white/80 hover:text-white font-mono text-xs tracking-widest uppercase cursor-pointer"
              >
                [ CLOSE X ]
              </button>

              {/* Expanded Image */}
              <div className="overflow-hidden rounded-xl bg-black aspect-video sm:aspect-auto sm:max-h-[70vh] flex items-center justify-center">
                <img
                  src={selectedMedia.src}
                  alt={selectedMedia.title}
                  className="w-full h-full object-contain max-h-[60vh] rounded-lg"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Lightbox Meta content */}
              <div className="p-4 text-left border-t border-gray-900 mt-2 bg-black/40 rounded-xl">
                <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                  <h4 className="font-display font-black text-sm text-white uppercase tracking-widest text-neon-cyan">
                    {selectedMedia.title}
                  </h4>
                  <span className="px-2.5 py-0.5 rounded bg-neon-pink/15 border border-neon-pink/30 text-[8px] font-mono font-bold text-neon-pink tracking-widest uppercase">
                    {selectedMedia.tag}
                  </span>
                </div>
                
                <p className="font-sans text-xs text-gray-300 font-light leading-relaxed">
                  {selectedMedia.description}
                </p>
                
                <div className="flex items-center space-x-2 text-[9px] font-mono text-gray-500 uppercase tracking-widest mt-4">
                  <Compass className="w-3.5 h-3.5 text-neon-cyan animate-spin" />
                  <span>Tohana, Haryana, India • Verifiable Original Photo</span>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
