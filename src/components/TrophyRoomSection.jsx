import React from 'react';
import { Award, Trophy, GitPullRequest, Crown, Sparkles, CheckCircle2, Star, ShieldCheck, Flame } from 'lucide-react';
import confetti from 'canvas-confetti';
import { playSpellChime } from './AmbientSoundController';

export default function TrophyRoomSection() {
  const triggerTrophySpark = (e, index) => {
    playSpellChime(600 + index * 100);
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 45,
      spread: 70,
      origin: { x, y },
      colors: ['#CD7F32', '#E6C280', '#48CAE4', '#F7E4B6', '#FFF4D9'],
      shapes: ['star', 'circle'],
      ticks: 120,
      scalar: 0.9
    });
  };

  const accolades = [
    {
      id: 'sih',
      cardNo: 'CARD NO. 01 • VALOR & ARCHITECTURE',
      title: 'Smart India Hackathon (SIH)',
      role: 'Team Leader & Lead System Architect',
      tier: 'National Arena Championship',
      icon: Trophy,
      tagline: 'Orchestrating high-stakes engineering under intense tournament pressure',
      portraitSymbol: '🦅👑',
      flavorQuote: 'Known for commanding multidisciplinary scholars in the 36-hour crucible, forging an AI mind-defense framework against traumatic distress.',
      highlights: [
        'Commanded and synchronized a multidisciplinary engineering team through high-pressure modular sprints.',
        'Architected an AI-powered mental health predictive monitoring framework addressing trauma manifestation.',
        'Spearheaded the technical defense and pitch delivery before national panel evaluators with clarity and impact.',
        'Facilitated debate, resolved integration bottlenecks, and unified machine learning models with accessible UI.'
      ],
      arcaneAttributes: [
        { label: 'Tactical Command', score: '99' },
        { label: 'System Scoping', score: '97' },
        { label: 'Jury Defense', score: '98' }
      ],
      tags: ['National Level', 'Team Leadership', 'System Architecture', 'High-Stakes Pitching'],
      medalIcon: '🥇'
    },
    {
      id: 'hacktoberfest',
      cardNo: 'CARD NO. 02 • ARITHMANCY & COMMONS',
      title: 'Hacktoberfest Open-Source Initiative',
      role: 'Algorithmic Optimization & Logistics Contributor',
      tier: 'Global Wizarding Commons',
      icon: GitPullRequest,
      tagline: 'Collaborating across global borders on real-world community software',
      portraitSymbol: '🌾✨',
      flavorQuote: 'Celebrated in the global commons for mastering agricultural arithmancy: optimizing net revenue over surface market rates to protect farmers.',
      highlights: [
        'Contributed to the MANDI-MITRA agricultural optimization repository, improving farmer net income calculation.',
        'Formulated multi-parameter algorithmic ranking comparing transit distance, vehicle fuel cost, and market rates.',
        'Navigated production git trees, managed feature branches, and adhered to rigorous code review and PR guidelines.',
        'Recognized for cleanly documented commits, modular Python logic, and empathetic farmer-first UX.'
      ],
      arcaneAttributes: [
        { label: 'Algorithmic Optimization', score: '98' },
        { label: 'Git Collaboration', score: '96' },
        { label: 'Farmer Economics', score: '99' }
      ],
      tags: ['Global Open Source', 'Pull Requests Merged', 'Algorithmic Optimization', 'Git & GitHub'],
      medalIcon: '🌐'
    }
  ];

  return (
    <section id="trophies" className="relative py-24 z-10">
      
      {/* Decorative Constellation Ribbon Divider */}
      <div className="max-w-4xl mx-auto px-4 mb-16 flex items-center justify-center gap-4 text-[#CD7F32]/50">
        <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#CD7F32]/40" />
        <span className="font-cinzel text-xs tracking-[0.3em] uppercase text-[#CD7F32] flex items-center gap-2">
          <span>✧</span> The Trophy Room • Chocolate Frog Collectible Cards <span>✧</span>
        </span>
        <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#CD7F32]/40" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1C2541]/70 border border-[#CD7F32]/30 text-xs font-cinzel text-[#E6C280] mb-3">
            <Trophy className="w-3.5 h-3.5 text-[#E6C280]" />
            <span>Honors of Valor & Intellect</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold text-[#FFF] mb-4">
            The Trophy Room & <span className="text-[#E6C280]">Wizarding Cards</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#8D99AE] leading-relaxed">
            In the grand tradition of Hogwarts, exceptional feats in national tournaments and open-source wizardry are commemorated as gilded collectible cards. Click any card to ignite celestial starlight!
          </p>
        </div>

        {/* Feature Accolades Grid — Styled like Chocolate Frog Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
          {accolades.map((item, idx) => (
            <div
              key={item.id}
              onClick={(e) => triggerTrophySpark(e, idx)}
              className="relative group rounded-3xl p-1 bg-gradient-to-b from-[#F7E4B6] via-[#CD7F32] to-[#8C5424] shadow-[0_15px_50px_rgba(205,127,50,0.35)] transition-all duration-300 hover:scale-[1.02] cursor-pointer"
            >
              {/* Inner Card Body with Deep Indigo/Sapphire Velveteen Texture */}
              <div className="rounded-[22px] bg-gradient-to-b from-[#0F1934] via-[#0B132B] to-[#070B16] p-6 sm:p-8 h-full flex flex-col justify-between border-2 border-[#CD7F32]/60 relative overflow-hidden">
                
                {/* Gold Foil Filigree Outer Border */}
                <div className="absolute inset-2 border border-dashed border-[#E6C280]/40 rounded-[18px] pointer-events-none" />

                {/* Shimmering Corner Pentagonal Ornaments */}
                <div className="absolute top-2 left-2 text-[#E6C280] text-xs">✦</div>
                <div className="absolute top-2 right-2 text-[#E6C280] text-xs">✦</div>
                <div className="absolute bottom-2 left-2 text-[#E6C280] text-xs">✦</div>
                <div className="absolute bottom-2 right-2 text-[#E6C280] text-xs">✦</div>

                <div>
                  {/* Card Serial Header */}
                  <div className="text-center pb-4 mb-4 border-b border-[#CD7F32]/30">
                    <span className="text-[10px] font-cinzel font-bold tracking-[0.25em] text-[#E6C280] uppercase block mb-1">
                      CHOCOLATE FROG COLLECTIBLE SERIES
                    </span>
                    <span className="text-[9px] font-mono text-[#8D99AE]">
                      {item.cardNo}
                    </span>
                  </div>

                  {/* Wizarding Portrait Frame */}
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1C2541] to-[#070B16] border-2 border-[#E6C280] flex items-center justify-center text-3xl shadow-[0_0_20px_rgba(230,194,128,0.4)] group-hover:scale-110 transition-transform shrink-0">
                      <span>{item.portraitSymbol}</span>
                    </div>

                    <div>
                      <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-[#FFF] group-hover:text-[#F7E4B6] transition-colors leading-tight">
                        {item.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Crown className="w-3.5 h-3.5 text-[#E6C280]" />
                        <span className="text-xs sm:text-sm font-sans font-semibold text-[#48CAE4]">
                          {item.role}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Daily Prophet / Chocolate Frog Flavor Biography */}
                  <div className="p-3.5 rounded-xl bg-[#070B16]/80 border border-[#CD7F32]/25 mb-5">
                    <p className="font-cormorant italic text-sm text-[#E0E6ED]/95 leading-relaxed">
                      "{item.flavorQuote}"
                    </p>
                  </div>

                  {/* Highlights Checklist */}
                  <div className="space-y-2.5 mb-6">
                    {item.highlights.map((point, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm font-sans text-[#E0E6ED]/85">
                        <CheckCircle2 className="w-4 h-4 text-[#CD7F32] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>

                  {/* Card Arcane Attributes Matrix */}
                  <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-[#1C2541]/50 border border-[#CD7F32]/30 mb-5 text-center">
                    {item.arcaneAttributes.map((attr, aIdx) => (
                      <div key={aIdx}>
                        <span className="block text-[9px] font-cinzel text-[#8D99AE] uppercase truncate">
                          {attr.label}
                        </span>
                        <span className="text-sm font-mono font-bold text-[#F7E4B6]">
                          {attr.score} / 100
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer Ribbon */}
                <div>
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#CD7F32]/20">
                    {item.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-0.5 rounded-md bg-[#070B16] border border-[#CD7F32]/30 text-[10px] font-mono text-[#E6C280]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-3 flex items-center justify-between text-[10px] font-cinzel text-[#8D99AE]">
                    <span className="flex items-center gap-1 text-[#E6C280]">
                      <Sparkles className="w-3 h-3" /> Tap card to spark starlight
                    </span>
                    <span className="text-[#48CAE4]">{item.tier}</span>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Ravenclaw House Honor Banners */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-[#0F1934]/60 border border-[#CD7F32]/25 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#1C2541] text-[#E6C280]">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-xs font-cinzel font-bold text-[#FFF]">Empathetic Leadership</span>
              <span className="text-[11px] text-[#8D99AE] font-sans">Guiding teams through high-stakes sprints</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#0F1934]/60 border border-[#CD7F32]/25 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#1C2541] text-[#48CAE4]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-xs font-cinzel font-bold text-[#FFF]">Ethical AI Principles</span>
              <span className="text-[11px] text-[#8D99AE] font-sans">Privacy-first and human-centric systems</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#0F1934]/60 border border-[#CD7F32]/25 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#1C2541] text-[#CD7F32]">
              <GitPullRequest className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-xs font-cinzel font-bold text-[#FFF]">Open Collaborative Spirit</span>
              <span className="text-[11px] text-[#8D99AE] font-sans">Believing knowledge thrives when shared</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
