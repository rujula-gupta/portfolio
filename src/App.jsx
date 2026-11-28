import React, { useState, useEffect } from 'react';
import CelestialCanvas from './components/CelestialCanvas';
import WandCursor from './components/WandCursor';
import Navbar from './components/Navbar';
import HogwartsEntranceGate from './components/HogwartsEntranceGate';
import HogwartsCastleMap from './components/HogwartsCastleMap';
import CastleHUD from './components/CastleHUD';
import HeroSection from './components/HeroSection';
import ScholarDeskSection from './components/ScholarDeskSection';
import TrophyRoomSection from './components/TrophyRoomSection';
import ProjectsSection from './components/ProjectsSection';
import OwlPostSection from './components/OwlPostSection';
import ResumeModal from './components/ResumeModal';
import { ArrowLeft } from 'lucide-react';
import { playSpellChime, playWaxSealSound } from './components/AmbientSoundController';

export default function App() {
  // Mode: 'castle' (New Hogwarts Spatial Entrance & Chamber Map) or 'classic' (Previous Single-Page Scroll Version)
  const [mode, setMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('mode') === 'classic') return 'classic';
    }
    return 'castle';
  });

  // Castle views: 'exterior' | 'castle-map' | 'common-room' | 'trophy-room' | 'archives' | 'owlery'
  const [currentView, setCurrentView] = useState('exterior');
  const [starlightBoost, setStarlightBoost] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [wandCursorEnabled, setWandCursorEnabled] = useState(true);

  // Sync mode changes with browser URL and history
  const switchToClassic = () => {
    playWaxSealSound();
    setMode('classic');
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('mode', 'classic');
      window.history.pushState({}, '', url.toString());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const switchToCastle = () => {
    playSpellChime(700);
    setMode('castle');
    setCurrentView('exterior');
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('mode', 'castle');
      window.history.pushState({}, '', url.toString());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      setMode(params.get('mode') === 'classic' ? 'classic' : 'castle');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleEnterCastle = () => {
    setCurrentView('castle-map');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectChamber = (chamberId) => {
    if (chamberId === 'headmaster-scroll') {
      setIsResumeOpen(true);
      return;
    }
    setCurrentView(chamberId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenMap = () => {
    playSpellChime(550);
    setCurrentView('castle-map');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExitCastle = () => {
    playWaxSealSound();
    setCurrentView('exterior');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#070B16] text-[#E0E6ED] font-sans selection:bg-[#B38043]/30 selection:text-[#F7E4B6]">
      
      {/* Interactive Celestial Constellation Background */}
      <CelestialCanvas starlightBoost={starlightBoost} />

      {/* Wand Spark Cursor Trail */}
      <WandCursor enabled={wandCursorEnabled} />

      {/* ========================================================
          OPTION 1: THE PREVIOUS VERSION (CLASSIC SCROLL MODE)
          Accessed via ?mode=classic or clicking "Classic Scroll Mode"
         ======================================================== */}
      {mode === 'classic' && (
        <>
          {/* Classic Fixed Floating Ravenclaw Navbar */}
          <Navbar
            onOpenResume={() => setIsResumeOpen(true)}
            starlightBoost={starlightBoost}
            setStarlightBoost={setStarlightBoost}
            onSwitchToCastle={switchToCastle}
          />

          <main className="relative z-10">
            {/* Section 1: Hero — The Astronomy Tower */}
            <HeroSection onOpenResume={() => setIsResumeOpen(true)} />

            {/* Section 2: Scholar’s Desk — About & Core Foundations */}
            <ScholarDeskSection />

            {/* Section 3: House Accolades — The Trophy Room */}
            <TrophyRoomSection />

            {/* Section 4: The Chamber of Projects — Enchanted Archives */}
            <ProjectsSection />

            {/* Section 5: The Owl Post & Ravenclaw Footer — Get In Touch */}
            <OwlPostSection />
          </main>
        </>
      )}

      {/* ========================================================
          OPTION 2: THE LATEST HOGWARTS CASTLE SPATIAL EXPERIENCE
          Default or accessed via ?mode=castle
         ======================================================== */}
      {mode === 'castle' && (
        <>
          {/* 1. First Page: Hogwarts Castle Exterior Gateway */}
          {currentView === 'exterior' && (
            <HogwartsEntranceGate
              onEnterCastle={handleEnterCastle}
              onSwitchToClassic={switchToClassic}
            />
          )}

          {/* 2. Inside Hogwarts: Castle Map / Navigation Hub */}
          {currentView !== 'exterior' && (
            <>
              {/* Persistent Castle HUD Bar at Top */}
              <CastleHUD
                currentView={currentView}
                onNavigate={(id) => {
                  setCurrentView(id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenMap={handleOpenMap}
                onExitCastle={handleExitCastle}
                onOpenResume={() => setIsResumeOpen(true)}
                onSwitchToClassic={switchToClassic}
                starlightBoost={starlightBoost}
                setStarlightBoost={setStarlightBoost}
              />

              <main className="relative z-10 pt-16">
                
                {/* View A: The Marauder's Castle Map (Chamber Selector) */}
                {currentView === 'castle-map' && (
                  <HogwartsCastleMap
                    onSelectChamber={handleSelectChamber}
                    onExitCastle={handleExitCastle}
                  />
                )}

                {/* View B: Inside Chamber 1 — Ravenclaw Common Room & Astronomy Tower */}
                {currentView === 'common-room' && (
                  <div className="animate-fadeIn">
                    <div className="max-w-7xl mx-auto px-4 pt-6 flex items-center justify-between border-b border-[#CD7F32]/20 pb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">🌌</span>
                        <div>
                          <span className="text-[10px] font-cinzel uppercase tracking-[0.2em] text-[#CD7F32] font-bold block">
                            HOGWARTS CASTLE • WEST WING TURRET
                          </span>
                          <h2 className="font-cinzel text-lg sm:text-xl font-bold text-[#F7E4B6]">
                            The Ravenclaw Common Room & Astronomy Tower
                          </h2>
                        </div>
                      </div>

                      <button
                        onClick={handleOpenMap}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F1934] border border-[#CD7F32]/40 text-xs font-cinzel text-[#E6C280] hover:border-[#CD7F32] transition-colors"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Return to Castle Map</span>
                      </button>
                    </div>

                    <HeroSection onOpenResume={() => setIsResumeOpen(true)} />
                    <ScholarDeskSection />
                  </div>
                )}

                {/* View C: Inside Chamber 2 — The Hogwarts Trophy Room */}
                {currentView === 'trophy-room' && (
                  <div className="animate-fadeIn">
                    <div className="max-w-7xl mx-auto px-4 pt-6 flex items-center justify-between border-b border-[#CD7F32]/20 pb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">🏆</span>
                        <div>
                          <span className="text-[10px] font-cinzel uppercase tracking-[0.2em] text-[#CD7F32] font-bold block">
                            HOGWARTS CASTLE • THIRD FLOOR CORRIDOR
                          </span>
                          <h2 className="font-cinzel text-lg sm:text-xl font-bold text-[#F7E4B6]">
                            The Trophy Room • Chocolate Frog Cards
                          </h2>
                        </div>
                      </div>

                      <button
                        onClick={handleOpenMap}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F1934] border border-[#CD7F32]/40 text-xs font-cinzel text-[#E6C280] hover:border-[#CD7F32] transition-colors"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Return to Castle Map</span>
                      </button>
                    </div>

                    <TrophyRoomSection />
                  </div>
                )}

                {/* View D: Inside Chamber 3 — The Enchanted Archives & Arithmancy Library */}
                {currentView === 'archives' && (
                  <div className="animate-fadeIn">
                    <div className="max-w-7xl mx-auto px-4 pt-6 flex items-center justify-between border-b border-[#CD7F32]/20 pb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">🔮</span>
                        <div>
                          <span className="text-[10px] font-cinzel uppercase tracking-[0.2em] text-[#CD7F32] font-bold block">
                            HOGWARTS CASTLE • RESTRICTED LIBRARY VAULT
                          </span>
                          <h2 className="font-cinzel text-lg sm:text-xl font-bold text-[#F7E4B6]">
                            The Enchanted Archives & Arithmancy Library
                          </h2>
                        </div>
                      </div>

                      <button
                        onClick={handleOpenMap}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F1934] border border-[#CD7F32]/40 text-xs font-cinzel text-[#E6C280] hover:border-[#CD7F32] transition-colors"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Return to Castle Map</span>
                      </button>
                    </div>

                    <ProjectsSection />
                  </div>
                )}

                {/* View E: Inside Chamber 4 — The Hogwarts Owlery Turret */}
                {currentView === 'owlery' && (
                  <div className="animate-fadeIn">
                    <div className="max-w-7xl mx-auto px-4 pt-6 flex items-center justify-between border-b border-[#CD7F32]/20 pb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">🦉</span>
                        <div>
                          <span className="text-[10px] font-cinzel uppercase tracking-[0.2em] text-[#CD7F32] font-bold block">
                            HOGWARTS CASTLE • HIGH ROOFTOP TURRET
                          </span>
                          <h2 className="font-cinzel text-lg sm:text-xl font-bold text-[#F7E4B6]">
                            The Hogwarts Owlery • Avian Dispatch
                          </h2>
                        </div>
                      </div>

                      <button
                        onClick={handleOpenMap}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F1934] border border-[#CD7F32]/40 text-xs font-cinzel text-[#E6C280] hover:border-[#CD7F32] transition-colors"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Return to Castle Map</span>
                      </button>
                    </div>

                    <OwlPostSection />
                  </div>
                )}

              </main>
            </>
          )}
        </>
      )}

      {/* Official Hogwarts O.W.L. & N.E.W.T. Transcript Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

    </div>
  );
}
