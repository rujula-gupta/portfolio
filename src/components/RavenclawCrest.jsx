import React from 'react';

export default function RavenclawCrest({ className = "w-10 h-10", showMotto = false }) {
  return (
    <div className={`relative flex flex-col items-center select-none ${className}`}>
      <svg
        viewBox="0 0 200 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_0_12px_rgba(205,127,50,0.5)]"
      >
        <defs>
          {/* Bronze metallic gradient */}
          <linearGradient id="bronzeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F7E4B6" />
            <stop offset="35%" stopColor="#CD7F32" />
            <stop offset="70%" stopColor="#8C5424" />
            <stop offset="100%" stopColor="#B38043" />
          </linearGradient>

          {/* Gold gradient */}
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF4D9" />
            <stop offset="50%" stopColor="#E6C280" />
            <stop offset="100%" stopColor="#CD7F32" />
          </linearGradient>

          {/* Sapphire / Night Sky shield gradient */}
          <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1C2541" />
            <stop offset="50%" stopColor="#0B132B" />
            <stop offset="100%" stopColor="#050811" />
          </linearGradient>

          {/* Lumos Cyan Gem Glow */}
          <radialGradient id="gemGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#48CAE4" />
            <stop offset="50%" stopColor="#00B4D8" />
            <stop offset="100%" stopColor="#0B132B" />
          </radialGradient>
        </defs>

        {/* Shield Outer Frame with Bronze Bevel */}
        <path
          d="M100 12 L172 44 C172 125 142 178 100 208 C58 178 28 125 28 44 Z"
          fill="url(#shieldGrad)"
          stroke="url(#bronzeGrad)"
          strokeWidth="6"
          strokeLinejoin="round"
        />

        {/* Shield Inner Filigree Border */}
        <path
          d="M100 22 L162 50 C162 120 136 168 100 195 C64 168 38 120 38 50 Z"
          fill="none"
          stroke="#CD7F32"
          strokeWidth="1.5"
          strokeDasharray="4 2"
          opacity="0.8"
        />

        {/* Constellation Lines on Shield */}
        <g opacity="0.35" stroke="#E6C280" strokeWidth="0.8">
          <line x1="50" y1="70" x2="80" y2="55" />
          <line x1="80" y1="55" x2="120" y2="55" />
          <line x1="120" y1="55" x2="150" y2="70" />
          <line x1="70" y1="110" x2="100" y2="90" />
          <line x1="100" y1="90" x2="130" y2="110" />
          <circle cx="50" cy="70" r="1.5" fill="#48CAE4" />
          <circle cx="80" cy="55" r="1.5" fill="#E6C280" />
          <circle cx="120" cy="55" r="1.5" fill="#E6C280" />
          <circle cx="150" cy="70" r="1.5" fill="#48CAE4" />
        </g>

        {/* Ravenclaw Majestic Eagle with Spread Wings */}
        <g transform="translate(0, 10)">
          {/* Left Wing Feathers */}
          <path
            d="M96 102 C82 86 64 80 44 88 C40 92 48 105 60 110 C46 112 45 124 55 128 C68 132 82 125 94 116 Z"
            fill="url(#bronzeGrad)"
          />
          <path
            d="M94 110 C82 98 62 95 48 102 C58 114 74 116 88 122 Z"
            fill="url(#goldGrad)"
            opacity="0.75"
          />

          {/* Right Wing Feathers */}
          <path
            d="M104 102 C118 86 136 80 156 88 C160 92 152 105 140 110 C154 112 155 124 145 128 C132 132 118 125 106 116 Z"
            fill="url(#bronzeGrad)"
          />
          <path
            d="M106 110 C118 98 138 95 152 102 C142 114 126 116 112 122 Z"
            fill="url(#goldGrad)"
            opacity="0.75"
          />

          {/* Eagle Body & Tail */}
          <path
            d="M100 85 C94 95 91 115 93 138 C96 150 100 156 100 156 C100 156 104 150 107 138 C109 115 106 95 100 85 Z"
            fill="url(#bronzeGrad)"
          />

          {/* Tail Plumage Fan */}
          <path
            d="M93 138 L86 158 L100 166 L114 158 L107 138 Z"
            fill="url(#goldGrad)"
          />

          {/* Eagle Head with Alert Profile & Curved Beak */}
          <path
            d="M100 75 C97 75 92 78 92 84 C92 90 98 94 102 94 C107 94 113 90 115 85 C115 82 112 80 110 79 C114 77 116 73 111 72 C106 71 103 75 100 75 Z"
            fill="url(#goldGrad)"
          />
          {/* Eagle Beak */}
          <path
            d="M112 79 C118 80 123 85 119 89 C116 88 114 85 112 83 Z"
            fill="#FFF4D9"
          />
          {/* Eagle Eye Gem */}
          <circle cx="106" cy="80" r="1.5" fill="#48CAE4" />
        </g>

        {/* Ravenclaw Diadem Crown at Crest Top */}
        <g transform="translate(0, 5)">
          {/* Diadem Crown Base Arc */}
          <path
            d="M72 48 C88 43 112 43 128 48 C126 53 118 56 100 56 C82 56 74 53 72 48 Z"
            fill="url(#goldGrad)"
            stroke="#CD7F32"
            strokeWidth="0.8"
          />
          {/* Diadem Center Winged Crown Point */}
          <path
            d="M100 32 L105 44 L95 44 Z"
            fill="url(#goldGrad)"
          />
          <path
            d="M86 38 L92 46 L82 46 Z"
            fill="url(#bronzeGrad)"
          />
          <path
            d="M114 38 L118 46 L108 46 Z"
            fill="url(#bronzeGrad)"
          />
          {/* Center Sapphire Jewel */}
          <circle cx="100" cy="46" r="3.2" fill="url(#gemGlow)" stroke="#FFF" strokeWidth="0.6" />
          <circle cx="86" cy="48" r="1.8" fill="#48CAE4" />
          <circle cx="114" cy="48" r="1.8" fill="#48CAE4" />
        </g>
      </svg>

      {showMotto && (
        <span className="mt-1 text-[9px] uppercase tracking-[0.25em] text-[#CD7F32] font-cinzel font-semibold text-center">
          Ravenclaw
        </span>
      )}
    </div>
  );
}
