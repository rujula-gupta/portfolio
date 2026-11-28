import React, { useState, useRef } from 'react';
import { Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function AstrolabeVisual() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    // Max tilt ~15 degrees
    setTilt({
      x: -(y / (rect.height / 2)) * 14,
      y: (x / (rect.width / 2)) * 14
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const handleOrbClick = (e) => {
    const rect = containerRef.current.getBoundingClientRect();
    const originX = (rect.left + rect.width / 2) / window.innerWidth;
    const originY = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 45,
      spread: 70,
      origin: { x: originX, y: originY },
      colors: ['#E6C280', '#48CAE4', '#CD7F32', '#FFF4D9', '#00B4D8'],
      shapes: ['star', 'circle'],
      scalar: 0.9,
      ticks: 120
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={handleOrbClick}
      className="relative w-72 h-72 sm:w-96 sm:h-96 md:w-[440px] md:h-[440px] flex items-center justify-center cursor-pointer select-none group"
      style={{
        perspective: '1000px',
      }}
    >
      {/* 3D Tilted Astrolabe Structure */}
      <div
        className="relative w-full h-full flex items-center justify-center transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Ambient Celestial Glow Behind Astrolabe */}
        <div className="absolute inset-4 rounded-full bg-radial from-[#48CAE4]/20 via-[#1C2541]/40 to-transparent blur-2xl group-hover:from-[#48CAE4]/35 transition-all duration-500" />

        {/* Outer Ring: Astrolabe Limb with Degree Ticks and Astrological Glyphs */}
        <div className="absolute inset-2 sm:inset-4 rounded-full border-2 border-[#CD7F32]/60 shadow-[0_0_25px_rgba(205,127,50,0.3)] flex items-center justify-center">
          {/* Outer Ring Dash Marks */}
          <div className="absolute inset-1 rounded-full border border-dashed border-[#E6C280]/40 animate-spin-slow" />
          
          {/* Cardinal Directions / Runes */}
          <span className="absolute top-1 text-[10px] font-cinzel text-[#E6C280] font-bold">N • 000°</span>
          <span className="absolute right-2 text-[10px] font-cinzel text-[#E6C280] font-bold">E • 090°</span>
          <span className="absolute bottom-1 text-[10px] font-cinzel text-[#E6C280] font-bold">S • 180°</span>
          <span className="absolute left-2 text-[10px] font-cinzel text-[#E6C280] font-bold">W • 270°</span>
        </div>

        {/* Second Ring: Rotating Constellation Ecliptic Band */}
        <div className="absolute inset-10 sm:inset-12 rounded-full border border-[#E6C280]/60 animate-spin-reverse flex items-center justify-center">
          <div className="absolute w-full h-[1px] bg-gradient-to-r from-transparent via-[#48CAE4]/60 to-transparent transform rotate-45" />
          <div className="absolute w-full h-[1px] bg-gradient-to-r from-transparent via-[#E6C280]/60 to-transparent transform -rotate-45" />
          
          {/* Constellation Star Markers on Ring */}
          <div className="absolute -top-1 w-2 h-2 rounded-full bg-[#48CAE4] shadow-[0_0_8px_#48CAE4]" />
          <div className="absolute -bottom-1 w-2 h-2 rounded-full bg-[#E6C280] shadow-[0_0_8px_#E6C280]" />
          <div className="absolute -left-1 w-1.5 h-1.5 rounded-full bg-[#F7E4B6]" />
          <div className="absolute -right-1 w-1.5 h-1.5 rounded-full bg-[#48CAE4]" />
        </div>

        {/* Third Ring: Inner Bronze Gyroscope Frame */}
        <div className="absolute inset-16 sm:inset-20 rounded-full border-2 border-[#CD7F32]/80 animate-spin-slow flex items-center justify-center">
          <div className="absolute inset-2 rounded-full border border-dotted border-[#CD7F32]/50" />
        </div>

        {/* Centerpiece: Glowing Ravenclaw Diadem & Sapphire Sphere */}
        <div className="relative z-10 w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-br from-[#1C2541] via-[#0B132B] to-[#070B16] border-2 border-[#E6C280] shadow-[0_0_35px_rgba(72,202,228,0.5),inset_0_0_20px_rgba(205,127,50,0.5)] flex flex-col items-center justify-center p-3 text-center transition-all duration-300 group-hover:scale-110">
          
          {/* Diadem Winged Icon */}
          <div className="relative mb-1">
            <svg viewBox="0 0 80 50" className="w-14 h-9 drop-shadow-[0_0_8px_rgba(230,194,128,0.8)]">
              <path
                d="M10 38 C25 20 55 20 70 38 C58 42 22 42 10 38 Z"
                fill="url(#diademBronze)"
                stroke="#E6C280"
                strokeWidth="1.2"
              />
              <path
                d="M40 8 L46 25 L34 25 Z"
                fill="#F7E4B6"
              />
              <path
                d="M26 15 L32 27 L22 27 Z"
                fill="#CD7F32"
              />
              <path
                d="M54 15 L58 27 L48 27 Z"
                fill="#CD7F32"
              />
              {/* Pulsing Lumos Sapphire */}
              <circle cx="40" cy="27" r="4.5" fill="#48CAE4" className="animate-pulse" />
              <circle cx="40" cy="27" r="2" fill="#FFF" />
              <defs>
                <linearGradient id="diademBronze" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F7E4B6" />
                  <stop offset="50%" stopColor="#CD7F32" />
                  <stop offset="100%" stopColor="#8C5424" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <span className="font-cinzel text-[11px] sm:text-xs font-bold text-[#F7E4B6] tracking-wider leading-tight">
            RAVENCLAW
          </span>
          <span className="text-[8px] sm:text-[9px] font-cinzel text-[#48CAE4] tracking-widest uppercase mt-0.5">
            Diadem Core
          </span>
          
          {/* Interactive touch hint */}
          <span className="absolute -bottom-6 text-[9px] font-sans text-[#8D99AE] opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#E6C280]" /> Click to spark starlight
          </span>
        </div>

        {/* Floating Orbital Particle Points */}
        <div className="absolute top-6 left-12 w-2 h-2 rounded-full bg-[#E6C280] shadow-[0_0_10px_#E6C280] animate-pulse" />
        <div className="absolute bottom-10 right-14 w-2.5 h-2.5 rounded-full bg-[#48CAE4] shadow-[0_0_12px_#48CAE4] animate-pulse" />
        <div className="absolute top-1/2 -left-3 w-1.5 h-1.5 rounded-full bg-[#FFF4D9]" />
        <div className="absolute top-1/3 -right-2 w-1.5 h-1.5 rounded-full bg-[#CD7F32]" />
      </div>
    </div>
  );
}
