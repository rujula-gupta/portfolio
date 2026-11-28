import React from 'react';
import { Compass, Sparkles, ArrowRight, BookOpen, Trophy, Scroll, Feather, Brain, Key, LogOut } from 'lucide-react';
import RavenclawCrest from './RavenclawCrest';
import { playSpellChime, playWaxSealSound } from './AmbientSoundController';

export default function HogwartsCastleMap({ onSelectChamber, onExitCastle }) {
  const chambers = [
    {
      id: 'common-room',
      title: 'Ravenclaw Common Room & Astronomy Tower',
      castleLocation: 'Highest Turret, West Wing of Hogwarts',
      icon: '🌌',
      themeColor: '#48CAE4',
      badge: 'Core Identity & Foundations',
      description: 'The lofty circular tower room with starry domed ceilings. Houses Rujula’s academic background in CSE-AIML, the 3D celestial astrolabe, and the four enchanted House Pastime spell cards.',
      contents: ['Scholar Foundations (Python, C, DSA, ML)', 'Interactive 3D Astrolabe', 'House Pastimes Spell Cards', 'Eagle Riddle Knocker'],
      actionLabel: 'Ascend to the Common Room'
    },
    {
      id: 'trophy-room',
      title: 'The Hogwarts Trophy Room',
      castleLocation: 'Third Floor Corridor, Hogwarts Castle',
      icon: '🏆',
      themeColor: '#E6C280',
      badge: 'Accolades & Distinctions',
      description: 'Gleaming glass display cases and silver plaques. Houses Rujula’s national competitive honors and open-source contributions presented as collectible Chocolate Frog Wizard Cards.',
      contents: ['Smart India Hackathon Team Leader Plaque', 'Hacktoberfest Global Contributor Card', 'Chocolate Frog Collectible Series', 'House Honor Badges'],
      actionLabel: 'Enter the Trophy Chamber'
    },
    {
      id: 'archives',
      title: 'The Enchanted Archives & Arithmancy Library',
      castleLocation: 'Library Restricted Vault, Hogwarts',
      icon: '🔮',
      themeColor: '#CD7F32',
      badge: 'Flagship Repositories & Case Studies',
      description: 'Deep stone vaults lined with glowing parchment grimoires. Houses the full technical case studies for the AI-Powered Mental Health Distress Prediction System and the MANDI-MITRA Agricultural Arithmancy engine.',
      contents: ['AI Mental Health & Mind Defense Case Study', '4-Stage Predictive AI Pipeline', 'MANDI-MITRA Arithmancy & Scenario', '5-Phase Engineering Approach'],
      actionLabel: 'Unlock the Arithmancy Archives'
    },
    {
      id: 'owlery',
      title: 'The Hogwarts Owlery Turret',
      castleLocation: 'High West Tower Rooftop, Hogwarts',
      icon: '🦉',
      themeColor: '#10B981',
      badge: 'The Owl Post & Direct Dispatch',
      description: 'Open-air stone arches filled with resting owls and fluttering wings. Dispatch an official Hogwarts Acceptance Letter scroll to Rujula with real-time feather quill writing audio.',
      contents: ['Hogwarts Acceptance Letter Scroll Form', 'Real-Time Feather Quill Audio FX', 'Wax Seal Dispatch Animation', 'GitHub, LinkedIn & Direct Floo Roosts'],
      actionLabel: 'Climb to the Owlery'
    },
    {
      id: 'headmaster-scroll',
      title: 'The High Archives & O.W.L. Records',
      castleLocation: 'Headmaster’s Tower & Examination Chamber',
      icon: '📜',
      themeColor: '#F7E4B6',
      badge: 'Ministry-Accredited Transcript (Resume)',
      description: 'The official parchment rolls sealed with the Ravenclaw wax stamp. Contains Rujula’s O.W.L. / N.E.W.T. examination grades, technical repertoire, and verified credentials with PDF export.',
      contents: ['Official O.W.L. & N.E.W.T. Marks Table', 'Verified Technical Grimoire Matrix', 'Leadership Credentials', 'Print / Save as PDF Functionality'],
      actionLabel: 'Examine Official O.W.L. Scroll'
    }
  ];

  const handleChamberClick = (id) => {
    playWaxSealSound();
    playSpellChime(650);
    onSelectChamber(id);
  };

  return (
    <div className="relative min-h-screen py-12 px-4 sm:px-6 lg:px-8 z-20">
      
      {/* Marauder's Map Thematic Header */}
      <div className="max-w-6xl mx-auto text-center mb-12">
        
        {/* Footprint / Marauder's Map Crest */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F1934]/90 border border-[#CD7F32]/60 shadow-[0_0_20px_rgba(205,127,50,0.3)] backdrop-blur-md mb-4">
          <Compass className="w-4 h-4 text-[#E6C280]" />
          <span className="text-xs font-cinzel font-bold tracking-widest text-[#F7E4B6] uppercase">
            Hogwarts Castle Interior • Marauder's Map
          </span>
          <Compass className="w-4 h-4 text-[#E6C280]" />
        </div>

        <h2 className="font-cinzel text-3xl sm:text-5xl font-extrabold text-[#FFF] mb-3">
          Inside <span className="shimmer-text">Hogwarts Castle</span>
        </h2>

        <p className="font-cormorant italic text-base sm:text-xl text-[#E0E6ED]/90 max-w-2xl mx-auto leading-relaxed mb-6">
          "Different chambers of the castle house different realms of Rujula's portfolio. Choose a location below to walk through its doors and explore."
        </p>

        {/* Exit to Castle Grounds Button */}
        <button
          onClick={onExitCastle}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B132B] border border-[#CD7F32]/40 text-xs font-cinzel text-[#8D99AE] hover:text-[#F7E4B6] hover:border-[#CD7F32] transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>← Step Outside to Castle Grounds & Black Lake</span>
        </button>
      </div>

      {/* Grid of Hogwarts Chambers */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {chambers.map((chamber) => (
          <div
            key={chamber.id}
            onClick={() => handleChamberClick(chamber.id)}
            className="rounded-2xl glass-ravenclaw p-6 sm:p-7 border border-[#CD7F32]/40 hover:border-[#E6C280] transition-all duration-300 hover:shadow-[0_15px_45px_rgba(205,127,50,0.3)] flex flex-col justify-between group cursor-pointer hover:-translate-y-1.5 relative overflow-hidden"
          >
            {/* Castle Chamber Glow Accent */}
            <div
              className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity pointer-events-none"
              style={{ backgroundColor: chamber.themeColor }}
            />

            <div>
              {/* Location Badge & Icon */}
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#1C2541] to-[#070B16] border border-[#CD7F32]/50 flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition-transform">
                  <span>{chamber.icon}</span>
                </div>
                <span className="text-[9px] font-mono uppercase px-2.5 py-1 rounded bg-[#070B16] border border-[#CD7F32]/30 text-[#E6C280] font-semibold text-right">
                  {chamber.badge}
                </span>
              </div>

              {/* Chamber Title & Castle Wing */}
              <h3 className="font-cinzel text-lg sm:text-xl font-bold text-[#FFF] group-hover:text-[#F7E4B6] transition-colors mb-1 leading-snug">
                {chamber.title}
              </h3>
              <span className="text-[11px] font-cinzel text-[#48CAE4] font-semibold block mb-3">
                📍 {chamber.castleLocation}
              </span>

              <p className="text-xs font-sans text-[#8D99AE] leading-relaxed mb-5">
                {chamber.description}
              </p>

              {/* Chamber Artifacts Checklist */}
              <div className="space-y-1.5 mb-6 py-3 border-y border-[#CD7F32]/20">
                <span className="text-[10px] font-cinzel uppercase tracking-wider text-[#CD7F32] block font-bold">
                  Enchanted Contents:
                </span>
                {chamber.contents.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-[11px] font-sans text-[#E0E6ED]/85">
                    <span className="text-[#E6C280] text-xs">✦</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Chamber Entry Action Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleChamberClick(chamber.id);
              }}
              className="w-full py-2.5 px-4 rounded-xl font-cinzel font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-[#1C2541] to-[#0F1934] group-hover:from-[#CD7F32] group-hover:to-[#8C5424] text-[#F7E4B6] group-hover:text-[#FFF] border border-[#CD7F32] shadow-sm flex items-center justify-center gap-2 transition-all"
            >
              <span>{chamber.actionLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>

          </div>
        ))}
      </div>

    </div>
  );
}
