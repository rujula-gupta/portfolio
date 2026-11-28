import React, { useState } from 'react';
import { Sparkles, Key, Compass, Shield, Scroll } from 'lucide-react';
import confetti from 'canvas-confetti';
import RavenclawCrest from './RavenclawCrest';
import { playWaxSealSound, playSpellChime } from './AmbientSoundController';

export default function HogwartsEntranceGate({ onEnterCastle, onSwitchToClassic }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleEnter = () => {
    playWaxSealSound();
    playSpellChime(700);

    confetti({
      particleCount: 70,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#CD7F32', '#E6C280', '#48CAE4', '#F7E4B6', '#FFF'],
      shapes: ['star', 'circle']
    });

    setIsOpening(true);
    setTimeout(() => {
      onEnterCastle();
    }, 700);
  };

  return (
    <div className={`relative min-h-screen flex flex-col justify-between overflow-hidden transition-all duration-700 select-none ${isOpening ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'}`}>
      
      {/* Hogwarts Castle Scottish Highlands Skyline SVG Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMax slice"
          className="w-full h-full object-cover"
        >
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#04060D" />
              <stop offset="45%" stopColor="#0B132B" />
              <stop offset="80%" stopColor="#1C2541" />
              <stop offset="100%" stopColor="#070B16" />
            </linearGradient>

            <linearGradient id="mountainGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0A1020" />
              <stop offset="100%" stopColor="#040710" />
            </linearGradient>

            <linearGradient id="castleGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#141E38" />
              <stop offset="50%" stopColor="#0C152B" />
              <stop offset="100%" stopColor="#050914" />
            </linearGradient>

            <linearGradient id="lakeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#050914" />
              <stop offset="50%" stopColor="#081024" />
              <stop offset="100%" stopColor="#02040A" />
            </linearGradient>
          </defs>

          <rect width="1440" height="900" fill="url(#skyGrad)" />

          <path
            d="M0 550 L120 480 L280 530 L450 430 L620 510 L780 440 L960 520 L1140 460 L1320 510 L1440 480 L1440 700 L0 700 Z"
            fill="url(#mountainGrad)"
            opacity="0.8"
          />

          <g fill="url(#castleGrad)">
            <path d="M220 560 L240 320 L245 230 L250 180 L255 230 L260 320 L280 560 Z" />
            <path d="M280 560 L290 380 L305 320 L310 380 L320 560 Z" />
            <polygon points="250,140 242,180 258,180" fill="#E6C280" opacity="0.6" />
            <polygon points="305,290 298,320 312,320" fill="#CD7F32" opacity="0.5" />

            <path d="M320 520 C350 490 380 490 410 520 C440 490 470 490 500 520 C530 490 560 490 590 520 L590 570 L320 570 Z" opacity="0.9" />

            <path d="M590 570 L600 350 L640 330 L740 330 L780 350 L790 570 Z" />
            <polygon points="690,260 595,340 785,340" fill="#0C152B" />
            <polygon points="690,190 684,260 696,260" fill="#CD7F32" opacity="0.7" />

            <path d="M820 570 L840 280 L855 160 L860 110 L865 160 L880 280 L900 570 Z" />
            <polygon points="860,70 850,110 870,110" fill="#48CAE4" opacity="0.7" />

            <path d="M900 570 L915 360 L935 360 L950 570 Z" />
            <polygon points="925,320 915,360 935,360" fill="#E6C280" opacity="0.5" />
            <path d="M950 570 L970 420 L1020 420 L1040 570 Z" />
            <path d="M1040 570 L1060 460 L1120 460 L1140 570 Z" />

            <path d="M180 560 C300 550 500 560 650 570 C850 565 1100 555 1250 580 L1250 720 L180 720 Z" fill="#060A16" />
          </g>

          <g fill="#F7E4B6" opacity="0.85">
            <rect x="620" y="380" width="8" height="24" rx="4" />
            <rect x="640" y="380" width="8" height="24" rx="4" />
            <rect x="660" y="380" width="8" height="24" rx="4" />
            <rect x="680" y="380" width="8" height="24" rx="4" />
            <rect x="700" y="380" width="8" height="24" rx="4" />
            <rect x="720" y="380" width="8" height="24" rx="4" />
            <rect x="740" y="380" width="8" height="24" rx="4" />

            <circle cx="860" cy="220" r="4" fill="#48CAE4" />
            <circle cx="860" cy="260" r="4" fill="#48CAE4" />
            <rect x="856" y="310" width="8" height="18" rx="3" fill="#48CAE4" />

            <circle cx="250" cy="270" r="3" />
            <rect x="247" y="340" width="6" height="14" rx="2" />
            <circle cx="305" cy="360" r="3" />
          </g>

          <rect x="0" y="680" width="1440" height="220" fill="url(#lakeGrad)" />

          <g stroke="#E6C280" opacity="0.25" strokeWidth="1.2">
            <line x1="620" y1="700" x2="740" y2="700" strokeDasharray="10 6" />
            <line x1="600" y1="720" x2="760" y2="720" strokeDasharray="16 8" />
            <line x1="840" y1="710" x2="880" y2="710" stroke="#48CAE4" strokeDasharray="8 4" />
            <line x1="830" y1="735" x2="890" y2="735" stroke="#48CAE4" strokeDasharray="14 6" />
            <line x1="230" y1="710" x2="270" y2="710" strokeDasharray="8 6" />
            <line x1="500" y1="760" x2="900" y2="760" strokeDasharray="30 15" opacity="0.15" />
          </g>

          <g transform="translate(680, 750)">
            <ellipse cx="0" cy="10" rx="14" ry="4" fill="#04060C" />
            <circle cx="0" cy="4" r="3" fill="#F7E4B6" />
          </g>
          <g transform="translate(560, 770)">
            <ellipse cx="0" cy="8" rx="12" ry="3" fill="#04060C" />
            <circle cx="0" cy="3" r="2.5" fill="#F7E4B6" />
          </g>
          <g transform="translate(800, 775)">
            <ellipse cx="0" cy="12" rx="15" ry="4" fill="#04060C" />
            <circle cx="0" cy="5" r="3" fill="#F7E4B6" />
          </g>
        </svg>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#070B16] via-[#070B16]/70 to-transparent pointer-events-none z-10" />

      {/* Top Banner Navigation */}
      <header className="relative z-20 pt-8 px-6 max-w-7xl mx-auto w-full flex items-center justify-between">
        <div className="flex items-center gap-3">
          <RavenclawCrest className="w-10 h-12" />
          <div>
            <span className="font-cinzel text-xs font-bold uppercase tracking-[0.25em] text-[#CD7F32] block">
              Hogwarts School of Witchcraft & Wizardry
            </span>
            <span className="font-cinzel text-lg sm:text-xl font-bold text-[#F7E4B6]">
              House of Ravenclaw
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {onSwitchToClassic && (
            <button
              onClick={onSwitchToClassic}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1C2541]/80 hover:bg-[#1C2541] border border-[#CD7F32]/50 hover:border-[#E6C280] text-xs font-cinzel text-[#F7E4B6] transition-colors shadow-sm"
              title="Switch to Classic Continuous Scroll Mode"
            >
              <Scroll className="w-3.5 h-3.5 text-[#E6C280]" />
              <span className="hidden sm:inline">Classic Scroll Mode</span>
            </button>
          )}

          <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F1934]/70 border border-[#CD7F32]/30 text-xs font-cinzel text-[#E6C280] backdrop-blur-sm">
            <span>Scottish Highlands • Midnight</span>
          </div>
        </div>
      </header>

      {/* Centerpiece: Welcome to Hogwarts & Grand Oak Doors Gate */}
      <div className="relative z-20 max-w-4xl mx-auto px-4 text-center my-auto py-12">
        
        {/* House Motto Ribbon */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F1934]/90 border border-[#CD7F32]/60 shadow-[0_0_25px_rgba(205,127,50,0.35)] backdrop-blur-md mb-6">
          <span className="text-[#48CAE4] text-xs">✨</span>
          <p className="text-xs sm:text-sm font-cinzel font-bold tracking-widest text-[#F7E4B6] uppercase">
            "Wit beyond measure is man's greatest treasure"
          </p>
          <span className="text-[#48CAE4] text-xs">✨</span>
        </div>

        <h1 className="font-cinzel text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#FFF] tracking-tight leading-[1.15] mb-4 drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
          Welcome to <span className="shimmer-text">Hogwarts Castle</span>
        </h1>

        <p className="font-cinzel text-base sm:text-xl md:text-2xl text-[#E6C280] font-semibold tracking-wide mb-3">
          The Portfolio & Digital Domain of <strong className="text-[#FFF]">Rujula Gupta</strong>
        </p>

        <p className="font-cormorant italic text-sm sm:text-lg text-[#E0E6ED]/90 max-w-2xl mx-auto leading-relaxed mb-8">
          "The castle doors stand tall against the Scottish mist. Beyond these ancient oak gates lie the Common Room, the Trophy Chamber, the Arithmancy Archives, and the Owlery. Cross the threshold to explore."
        </p>

        {/* The Great Oak Castle Doors & Entrance Trigger */}
        <div className="flex flex-col items-center gap-4">
          <button
            onClick={handleEnter}
            className="group relative px-8 py-4 rounded-2xl bg-gradient-to-r from-[#8C5424] via-[#CD7F32] to-[#8C5424] hover:brightness-110 text-[#FFF] font-cinzel font-bold text-sm sm:text-base uppercase tracking-widest border-2 border-[#F7E4B6] shadow-[0_0_35px_rgba(205,127,50,0.6)] transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-3 cursor-pointer"
          >
            <span className="w-7 h-7 rounded-full bg-[#593E1D] text-[#E6C280] flex items-center justify-center text-sm border border-[#E6C280] shadow-inner group-hover:rotate-12 transition-transform">
              🦅
            </span>
            <span>Push Open the Great Oak Doors — Enter Hogwarts</span>
            <Sparkles className="w-5 h-5 text-[#F7E4B6] animate-pulse" />
          </button>

          <div className="flex items-center gap-4 text-xs font-mono text-[#8D99AE]">
            <span className="flex items-center gap-1.5">
              <Key className="w-3.5 h-3.5 text-[#E6C280]" />
              Cast Alohomora to enter chambers inside
            </span>

            {onSwitchToClassic && (
              <>
                <span>•</span>
                <button
                  onClick={onSwitchToClassic}
                  className="text-[#E6C280] hover:underline flex items-center gap-1 font-cinzel"
                >
                  <Scroll className="w-3.5 h-3.5" />
                  <span>View Classic Single-Page Scroll</span>
                </button>
              </>
            )}
          </div>
        </div>

      </div>

      <footer className="relative z-20 py-6 text-center text-xs font-cinzel text-[#8D99AE]/80">
        <span>Hogwarts School of Witchcraft & Wizardry • Class of 2029 • Rujula Gupta</span>
      </footer>

    </div>
  );
}
