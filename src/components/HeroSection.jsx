import React from 'react';
import { Scroll, Send, Compass, Sparkles, Feather, ArrowDown, Shield, Brain, Terminal, Award } from 'lucide-react';
import AstrolabeVisual from './AstrolabeVisual';
import FloatingCandles from './FloatingCandles';
import RavenclawDoorKnocker from './RavenclawDoorKnocker';

export default function HeroSection({ onOpenResume }) {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      
      {/* Hogwarts Enchanted Floating Candles in the High Turret Sky */}
      <FloatingCandles />

      {/* Decorative Celestial Arch Accents */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-full max-w-6xl h-96 bg-gradient-to-b from-[#1C2541]/30 via-transparent to-transparent pointer-events-none rounded-[100px] blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-20">
        
        {/* House Motto Banner */}
        <div className="flex justify-center mb-4">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0F1934]/80 border border-[#CD7F32]/50 shadow-[0_0_20px_rgba(205,127,50,0.25)] backdrop-blur-md">
            <span className="text-[#48CAE4] text-xs">✨</span>
            <p className="text-xs sm:text-sm font-cinzel font-semibold tracking-widest text-[#E6C280] uppercase">
              "Wit beyond measure is man's greatest treasure"
            </p>
            <span className="text-[#48CAE4] text-xs">✨</span>
          </div>
        </div>

        {/* Ravenclaw Eagle Riddle Door Knocker Entry Challenge */}
        <RavenclawDoorKnocker />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center mt-6">
          
          {/* Left Column: Hero Text & Arcane Call-to-Actions */}
          <div className="lg:col-span-7 text-center lg:text-left">
            
            {/* Thematic Greeting */}
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-3">
              <span className="w-8 h-[1px] bg-gradient-to-r from-transparent to-[#CD7F32]" />
              <span className="text-xs sm:text-sm font-cinzel text-[#48CAE4] uppercase tracking-[0.25em]">
                The Astronomy Tower • Chamber of Mind
              </span>
              <span className="w-8 h-[1px] bg-gradient-to-l from-transparent to-[#CD7F32]" />
            </div>

            <h1 className="font-cinzel text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#FFF] leading-[1.15] mb-5">
              Welcome to the <br className="hidden sm:inline" />
              <span className="shimmer-text">Common Room</span> <br />
              of <span className="text-[#F7E4B6]">Rujula Gupta</span>
            </h1>

            {/* Subheading */}
            <div className="mb-6 p-3 sm:p-4 rounded-xl bg-[#0F1934]/60 border-l-2 border-l-[#CD7F32] border-y border-r border-[#CD7F32]/20 backdrop-blur-sm max-w-2xl mx-auto lg:mx-0">
              <p className="text-sm sm:text-base font-sans font-medium text-[#E0E6ED] leading-relaxed">
                <span className="text-[#E6C280] font-semibold">1st Year B.Tech Scholar in Computer Science & AI/ML</span>
                <span className="text-[#8D99AE] mx-2">|</span>
                <span className="text-[#48CAE4]">Builder, Leader & Open-Source Explorer</span>
              </p>
            </div>

            {/* Tagline */}
            <p className="font-cormorant italic text-lg sm:text-xl md:text-2xl text-[#E0E6ED]/90 max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-8">
              "Blending deep analytical logic with human-centered artificial intelligence — unraveling complex algorithms as if deciphering the ancient arithmancy of our digital realm."
            </p>

            {/* Call-to-Actions (CTAs) */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10">
              
              {/* 📜 Explore Grimoire of Projects */}
              <button
                onClick={() => scrollTo('#projects')}
                className="group relative px-6 py-3 rounded-xl font-cinzel font-semibold text-xs sm:text-sm text-[#F7E4B6] bg-gradient-to-r from-[#1C2541] to-[#0F1934] border border-[#CD7F32] shadow-[0_0_20px_rgba(205,127,50,0.3)] hover:shadow-[0_0_30px_rgba(72,202,228,0.4)] hover:border-[#48CAE4] transition-all duration-300 flex items-center gap-2.5 hover:-translate-y-0.5"
              >
                <Scroll className="w-4 h-4 text-[#E6C280] group-hover:text-[#48CAE4] transition-colors" />
                <span>Explore Grimoire of Projects</span>
              </button>

              {/* 🦉 Dispatch an Owl */}
              <button
                onClick={() => scrollTo('#contact')}
                className="group px-5 py-3 rounded-xl font-cinzel font-semibold text-xs sm:text-sm text-[#E0E6ED] bg-[#0B132B]/90 hover:bg-[#1C2541] border border-[#CD7F32]/40 hover:border-[#CD7F32] shadow-sm hover:shadow-[0_0_15px_rgba(205,127,50,0.25)] transition-all duration-300 flex items-center gap-2 hover:-translate-y-0.5"
              >
                <Feather className="w-4 h-4 text-[#CD7F32] group-hover:text-[#E6C280] transition-colors" />
                <span>Dispatch an Owl</span>
              </button>

              {/* 📥 Summon Parchment (Resume) */}
              <button
                onClick={onOpenResume}
                className="group px-5 py-3 rounded-xl font-cinzel font-semibold text-xs sm:text-sm text-[#1A1713] bg-gradient-to-r from-[#F5EEDB] via-[#E6C280] to-[#CD7F32] hover:brightness-110 border border-[#CD7F32] shadow-[0_0_20px_rgba(205,127,50,0.4)] transition-all duration-300 flex items-center gap-2 hover:-translate-y-0.5"
              >
                <Sparkles className="w-4 h-4 text-[#1A1713]" />
                <span>Summon O.W.L. Scroll</span>
              </button>
            </div>

            {/* Quick Stat Badges / Ravenclaw Pillars */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto lg:mx-0">
              <div className="p-2.5 rounded-lg bg-[#0F1934]/60 border border-[#CD7F32]/25 text-center">
                <span className="block text-[10px] font-cinzel text-[#8D99AE] uppercase tracking-wider">House</span>
                <span className="text-xs sm:text-sm font-cinzel font-bold text-[#E6C280]">Ravenclaw</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#0F1934]/60 border border-[#CD7F32]/25 text-center">
                <span className="block text-[10px] font-cinzel text-[#8D99AE] uppercase tracking-wider">Discipline</span>
                <span className="text-xs sm:text-sm font-cinzel font-bold text-[#48CAE4]">CSE-AIML</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#0F1934]/60 border border-[#CD7F32]/25 text-center">
                <span className="block text-[10px] font-cinzel text-[#8D99AE] uppercase tracking-wider">Hackathon</span>
                <span className="text-xs sm:text-sm font-cinzel font-bold text-[#F7E4B6]">SIH Leader</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#0F1934]/60 border border-[#CD7F32]/25 text-center">
                <span className="block text-[10px] font-cinzel text-[#8D99AE] uppercase tracking-wider">Community</span>
                <span className="text-xs sm:text-sm font-cinzel font-bold text-[#CD7F32]">Open-Source</span>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Celestial Astrolabe */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <AstrolabeVisual />
            
            {/* Ambient Label underneath Astrolabe */}
            <div className="mt-4 flex items-center gap-2 text-xs font-cinzel text-[#8D99AE]">
              <Compass className="w-3.5 h-3.5 text-[#CD7F32]" />
              <span>Interactive Celestial Astrolabe & Diadem Core</span>
            </div>
          </div>

        </div>

        {/* Scroll Prompt Arrow */}
        <div className="flex justify-center mt-12">
          <button
            onClick={() => scrollTo('#scholar')}
            className="flex flex-col items-center gap-1 text-[#8D99AE] hover:text-[#E6C280] transition-colors group focus:outline-none"
          >
            <span className="text-[10px] font-cinzel tracking-widest uppercase">Descend to Scholar's Desk</span>
            <ArrowDown className="w-4 h-4 animate-bounce text-[#CD7F32] group-hover:text-[#E6C280]" />
          </button>
        </div>

      </div>
    </section>
  );
}
