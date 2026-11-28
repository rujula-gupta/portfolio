import React, { useState, useEffect } from 'react';
import { Sparkles, Scroll, Menu, X, Feather, Compass } from 'lucide-react';
import RavenclawCrest from './RavenclawCrest';
import AmbientSoundController from './AmbientSoundController';

export default function Navbar({ onOpenResume, starlightBoost, setStarlightBoost, onSwitchToCastle }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Astronomy Tower', href: '#hero', icon: '🌌' },
    { name: "Scholar's Desk", href: '#scholar', icon: '📜' },
    { name: 'Trophy Room', href: '#trophies', icon: '🏆' },
    { name: 'Chamber of Projects', href: '#projects', icon: '🔮' },
    { name: 'The Owl Post', href: '#contact', icon: '🦉' },
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#070B16]/90 backdrop-blur-md border-b border-[#CD7F32]/25 py-2.5 shadow-[0_4px_30px_rgba(5,8,17,0.8)]'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Ravenclaw Brand */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="w-9 h-10 transition-transform duration-300 group-hover:scale-110">
              <RavenclawCrest className="w-full h-full" />
            </div>
            <div className="flex flex-col">
              <span className="font-cinzel font-bold text-lg tracking-wider text-[#F7E4B6] group-hover:text-[#FFF] transition-colors">
                RUJULA GUPTA
              </span>
              <span className="text-[10px] tracking-[0.2em] font-cinzel text-[#CD7F32] uppercase group-hover:text-[#E6C280] transition-colors flex items-center gap-1">
                <span>House of Ravenclaw</span>
                <span className="w-1 h-1 rounded-full bg-[#48CAE4] inline-block animate-pulse" />
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#0F1934]/60 border border-[#CD7F32]/20 px-3 py-1.5 rounded-full backdrop-blur-sm">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="px-3.5 py-1.5 rounded-full text-xs font-cinzel text-[#E0E6ED] hover:text-[#F7E4B6] hover:bg-[#1C2541]/80 hover:border hover:border-[#CD7F32]/40 transition-all duration-200 flex items-center gap-1.5"
              >
                <span>{link.icon}</span>
                <span>{link.name}</span>
              </a>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Switch to Hogwarts Castle Experience Button */}
            {onSwitchToCastle && (
              <button
                onClick={onSwitchToCastle}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-cinzel font-bold text-[#E6C280] bg-[#1C2541]/80 hover:bg-[#1C2541] border border-[#CD7F32]/60 hover:border-[#E6C280] transition-all shadow-sm"
                title="Switch to Hogwarts Castle Spatial Experience"
              >
                <span>🏰</span>
                <span className="hidden sm:inline">Hogwarts Castle Mode</span>
              </button>
            )}

            {/* Ambient Sound Synthesizer */}
            <AmbientSoundController />

            {/* Lumos Starlight Booster Toggle */}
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

            {/* Summon Parchment (Resume) CTA */}
            <button
              onClick={onOpenResume}
              className="relative group hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-cinzel font-semibold text-[#1A1713] bg-gradient-to-r from-[#F5EEDB] via-[#E6C280] to-[#CD7F32] hover:brightness-110 border border-[#CD7F32] shadow-[0_0_12px_rgba(205,127,50,0.35)] transition-all duration-300 hover:scale-105"
            >
              <Scroll className="w-3.5 h-3.5 text-[#1A1713]" />
              <span>O.W.L. Scroll</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-[#0F1934] border border-[#CD7F32]/30 text-[#E0E6ED] hover:text-[#E6C280]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#070B16]/98 border-b border-[#CD7F32]/30 px-6 py-6 backdrop-blur-xl animate-fadeIn">
          <div className="flex flex-col gap-3">
            {onSwitchToCastle && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSwitchToCastle();
                }}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-xs font-cinzel font-bold text-[#F7E4B6] bg-[#1C2541] border border-[#CD7F32]"
              >
                <span>🏰</span>
                <span>Switch to Hogwarts Castle Mode</span>
              </button>
            )}

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-cinzel text-[#E0E6ED] hover:text-[#F7E4B6] hover:bg-[#1C2541]/70 border border-transparent hover:border-[#CD7F32]/30 transition-all"
              >
                <span className="text-base">{link.icon}</span>
                <span>{link.name}</span>
              </a>
            ))}

            <div className="pt-3 border-t border-[#CD7F32]/20 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-xs font-cinzel font-bold text-[#1A1713] bg-gradient-to-r from-[#F5EEDB] via-[#E6C280] to-[#CD7F32] border border-[#CD7F32]"
              >
                <Scroll className="w-4 h-4 text-[#1A1713]" />
                <span>Summon O.W.L. Scroll (Resume)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
