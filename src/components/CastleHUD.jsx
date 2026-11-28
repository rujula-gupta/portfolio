import React from 'react';
import { Compass, Map, LogOut, Scroll, Sparkles } from 'lucide-react';
import RavenclawCrest from './RavenclawCrest';
import AmbientSoundController, { playSpellChime, playWaxSealSound } from './AmbientSoundController';

export default function CastleHUD({
  currentView,
  onNavigate,
  onOpenMap,
  onExitCastle,
  onOpenResume,
  onSwitchToClassic,
  starlightBoost,
  setStarlightBoost
}) {
  const chamberTabs = [
    { id: 'common-room', label: 'Common Room', icon: '🌌' },
    { id: 'trophy-room', label: 'Trophy Room', icon: '🏆' },
    { id: 'archives', label: 'Archives', icon: '🔮' },
    { id: 'owlery', label: 'Owlery', icon: '🦉' },
  ];

  const handleTabClick = (id) => {
    playSpellChime(600);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#070B16]/95 backdrop-blur-md border-b border-[#CD7F32]/30 py-2.5 shadow-[0_4px_30px_rgba(5,8,17,0.85)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          
          {/* Left: Brand & Castle Location */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenMap}
              className="flex items-center gap-2 group text-left focus:outline-none"
              title="Return to Hogwarts Castle Map"
            >
              <RavenclawCrest className="w-8 h-9 transition-transform group-hover:scale-110" />
              <div>
                <span className="font-cinzel font-bold text-sm sm:text-base text-[#F7E4B6] group-hover:text-[#FFF] transition-colors flex items-center gap-1.5">
                  <span>HOGWARTS CASTLE</span>
                  <span className="hidden sm:inline text-[#8D99AE] font-normal text-xs">• Rujula Gupta</span>
                </span>
                <span className="text-[10px] font-cinzel text-[#48CAE4] flex items-center gap-1">
                  <Compass className="w-3 h-3 text-[#E6C280]" />
                  <span>Click for Castle Map</span>
                </span>
              </div>
            </button>
          </div>

          {/* Center: Quick Chamber Traveler Pills */}
          <nav className="hidden md:flex items-center gap-1 bg-[#0F1934]/70 border border-[#CD7F32]/25 px-2 py-1 rounded-full">
            {chamberTabs.map((tab) => {
              const isActive = currentView === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`px-3 py-1 rounded-full text-xs font-cinzel font-semibold transition-all flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#1C2541] to-[#0F1934] text-[#F7E4B6] border border-[#CD7F32] shadow-sm'
                      : 'text-[#8D99AE] hover:text-[#E0E6ED] hover:bg-[#1C2541]/40'
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            
            {/* Open Castle Map Button */}
            <button
              onClick={onOpenMap}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-cinzel font-bold text-[#E6C280] bg-[#1C2541]/80 hover:bg-[#1C2541] border border-[#CD7F32]/50 hover:border-[#E6C280] transition-all"
              title="View all Hogwarts Chambers Map"
            >
              <Map className="w-3.5 h-3.5 text-[#E6C280]" />
              <span className="hidden sm:inline">Castle Map</span>
            </button>

            {/* Switch to Classic Continuous Scroll Mode Button */}
            {onSwitchToClassic && (
              <button
                onClick={onSwitchToClassic}
                className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-cinzel font-semibold text-[#8D99AE] hover:text-[#F7E4B6] bg-[#0B132B]/80 hover:bg-[#1C2541] border border-[#CD7F32]/30 hover:border-[#CD7F32]/70 transition-all"
                title="Switch to Previous Classic Continuous Scroll Version"
              >
                <Scroll className="w-3.5 h-3.5 text-[#CD7F32]" />
                <span>Classic Scroll</span>
              </button>
            )}

            {/* Audio Hearth Ambiance Synthesizer */}
            <AmbientSoundController />

            {/* Lumos Starlight Toggle */}
            <button
              onClick={() => setStarlightBoost(!starlightBoost)}
              title={starlightBoost ? "Dim Starlight (Nox)" : "Kindle Starlight (Lumos)"}
              className={`p-2 rounded-full border transition-all duration-300 text-xs ${
                starlightBoost
                  ? 'bg-[#48CAE4]/20 border-[#48CAE4] text-[#48CAE4] shadow-[0_0_15px_rgba(72,202,228,0.5)]'
                  : 'bg-[#0B132B]/80 border-[#CD7F32]/30 text-[#8D99AE] hover:text-[#E6C280] hover:border-[#CD7F32]/70'
              }`}
            >
              <Sparkles className="w-4 h-4" />
            </button>

            {/* Summon O.W.L. Scroll (Resume) Button */}
            <button
              onClick={onOpenResume}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-cinzel font-semibold text-[#1A1713] bg-gradient-to-r from-[#F5EEDB] via-[#E6C280] to-[#CD7F32] hover:brightness-110 border border-[#CD7F32] shadow-sm transition-all"
            >
              <Scroll className="w-3.5 h-3.5 text-[#1A1713]" />
              <span>O.W.L. Scroll</span>
            </button>

            {/* Step Outside to Castle Grounds */}
            <button
              onClick={onExitCastle}
              className="p-2 rounded-full bg-[#0B132B] hover:bg-[#1C2541] border border-[#CD7F32]/30 text-[#8D99AE] hover:text-[#F7E4B6] transition-colors"
              title="Step Outside to Castle Grounds & Black Lake"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>

          </div>
        </div>
      </div>
    </header>
  );
}
