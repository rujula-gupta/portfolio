import React from 'react';
import { playSpellChime } from './AmbientSoundController';

export default function FloatingCandles() {
  const candles = [
    { id: 1, left: '8%', top: '14%', delay: '0s', duration: '5.5s', scale: 0.9 },
    { id: 2, left: '22%', top: '8%', delay: '1.2s', duration: '6.2s', scale: 1.1 },
    { id: 3, left: '38%', top: '18%', delay: '2.5s', duration: '5.8s', scale: 0.85 },
    { id: 4, left: '62%', top: '10%', delay: '0.8s', duration: '6.5s', scale: 1 },
    { id: 5, left: '78%', top: '22%', delay: '1.8s', duration: '5.2s', scale: 0.8 },
    { id: 6, left: '92%', top: '12%', delay: '2.1s', duration: '6s', scale: 0.95 },
    { id: 7, left: '14%', top: '35%', delay: '3.1s', duration: '6.8s', scale: 0.75 },
    { id: 8, left: '85%', top: '38%', delay: '1.5s', duration: '5.6s', scale: 0.85 },
  ];

  const handleCandleClick = (id) => {
    playSpellChime(650 + id * 50);
  };

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
      {candles.map((c) => (
        <div
          key={c.id}
          onClick={() => handleCandleClick(c.id)}
          className="absolute pointer-events-auto cursor-pointer group select-none transition-transform hover:scale-125"
          style={{
            left: c.left,
            top: c.top,
            transform: `scale(${c.scale})`,
            animation: `float-gentle ${c.duration} ease-in-out infinite`,
            animationDelay: c.delay
          }}
          title="Enchanted Hogwarts Floating Candle (Click to chime)"
        >
          {/* Candle Glow Halo */}
          <div className="absolute -top-7 -left-5 w-14 h-14 rounded-full bg-radial from-[#F7E4B6]/40 via-[#E6C280]/20 to-transparent blur-md group-hover:from-[#48CAE4]/50 transition-colors" />

          {/* Flickering Teardrop Flame */}
          <div className="relative w-4 h-6 mx-auto -mb-1 animate-pulse" style={{ animationDuration: '1.8s' }}>
            <svg viewBox="0 0 20 30" className="w-full h-full drop-shadow-[0_0_6px_#F7E4B6]">
              {/* Outer Golden Orange Flame */}
              <path
                d="M10 2 C10 2 3 12 3 20 C3 25 6 28 10 28 C14 28 17 25 17 20 C17 12 10 2 10 2 Z"
                fill="#CD7F32"
              />
              {/* Mid Bright Yellow Flame */}
              <path
                d="M10 6 C10 6 5 14 5 21 C5 25 7 27 10 27 C13 27 15 25 15 21 C15 14 10 6 10 6 Z"
                fill="#F7E4B6"
              />
              {/* Inner White-Cyan Core Flame */}
              <path
                d="M10 12 C10 12 7 17 7 22 C7 24 8 26 10 26 C12 26 13 24 13 22 C13 17 10 12 10 12 Z"
                fill="#FFF"
              />
            </svg>
          </div>

          {/* Candle Wax Cylinder with Drippings */}
          <div className="w-4 h-12 bg-gradient-to-r from-[#EDE2C7] via-[#FAF6EC] to-[#D8CCA8] rounded-b-sm border-t border-[#8C5424]/40 shadow-[0_4px_8px_rgba(0,0,0,0.6)] relative overflow-hidden">
            {/* Candle wick */}
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-0.5 h-1.5 bg-[#3E3832]" />
            {/* Wax drip highlight */}
            <div className="w-1.5 h-3 bg-[#FAF6EC] rounded-full mx-auto mt-1 opacity-80" />
            <div className="w-1 h-2 bg-[#D8CCA8] rounded-full ml-0.5 mt-2 opacity-60" />
          </div>
        </div>
      ))}
    </div>
  );
}
