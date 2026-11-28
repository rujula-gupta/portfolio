import React, { useState } from 'react';
import { BookOpen, Sparkles, Code2, Cpu, Dumbbell, Palette, Music, Bookmark, Layers, ChevronRight } from 'lucide-react';

export default function ScholarDeskSection() {
  const [activeSpellCard, setActiveSpellCard] = useState(null);

  const pastimes = [
    {
      id: 'athletics',
      icon: '🏸🏀',
      incantation: 'Avis Agilitas',
      title: 'Badminton & Basketball',
      subtitle: 'Fast Reflexes, Strategy & Teamwork',
      aspect: 'Kinetic & Tactical Mastery',
      glowColor: '#E6C280',
      description:
        'Cultivating lightning-fast court reflexes, tactical positioning, and relentless teamwork. High-tempo matches sharpen split-second problem-solving and rapid adaptability under pressure.',
      arcaneStats: [
        { label: 'Reflexes', value: '98%' },
        { label: 'Team Synergy', value: '96%' },
        { label: 'Endurance', value: '94%' }
      ],
      quote: '"Victory on the court, like clean code, is born from situational awareness and disciplined practice."'
    },
    {
      id: 'fine-arts',
      icon: '🎨',
      incantation: 'Coloris Revelio',
      title: 'Fine Arts & Aesthetics',
      subtitle: 'Creative Perspective & Storytelling',
      aspect: 'Visual Harmony & Design',
      glowColor: '#48CAE4',
      description:
        'Translating complex human emotions and concepts into visual form. Harnessing color harmony, spatial composition, and aesthetic balance to design human-centered interfaces that captivate and communicate.',
      arcaneStats: [
        { label: 'Visual Storytelling', value: '97%' },
        { label: 'Aesthetic Balance', value: '95%' },
        { label: 'Creative Empathy', value: '98%' }
      ],
      quote: '"Art gives emotional resonance to the coldest equations; form and function must breathe together."'
    },
    {
      id: 'reading',
      icon: '📖',
      incantation: 'Legilimens Librorum',
      title: 'Voracious Reading',
      subtitle: 'Wisdom, Papers & Chronicles',
      aspect: 'Arcane Knowledge Acquisition',
      glowColor: '#CD7F32',
      description:
        'Seeking timeless wisdom and bleeding-edge knowledge across computer science research papers, foundational literature, speculative fiction, and historical chronicles.',
      arcaneStats: [
        { label: 'Curiosity Engine', value: '100%' },
        { label: 'Research Depth', value: '95%' },
        { label: 'Pattern Synthesis', value: '96%' }
      ],
      quote: '"In every paper and volume lies a doorway to a new realm of computational insight."'
    },
    {
      id: 'music',
      icon: '🎵',
      incantation: 'Sonorus Harmonia',
      title: 'Musical Harmonies',
      subtitle: 'Coding Sprints & Flow State',
      aspect: 'Acoustic Focus & Rhythm',
      glowColor: '#00B4D8',
      description:
        'Harmonizing intense analytical coding sprints with immersive acoustic melodies. Musical cadence unlocks deep focus states and mirrors the polyphonic nature of concurrent systems.',
      arcaneStats: [
        { label: 'Flow State Induction', value: '99%' },
        { label: 'Rhythmic Cadence', value: '95%' },
        { label: 'Auditory Focus', value: '98%' }
      ],
      quote: '"Coding and counterpoint are kindred spirits; structure, variation, and tempo define both."'
    }
  ];

  const skillClusters = [
    {
      category: 'Elemental Languages',
      icon: Code2,
      skills: [
        { name: 'Python', level: 'Advanced Spellcraft', badge: 'Primary' },
        { name: 'C Language', level: 'Memory & Low-level Roots', badge: 'Core' },
        { name: 'Data Structures', level: 'Trees, Graphs, Pointers', badge: 'Foundation' },
        { name: 'Algorithms', level: 'Asymptotic Optimization', badge: 'Foundation' }
      ]
    },
    {
      category: 'AI & Computational Mind',
      icon: Cpu,
      skills: [
        { name: 'Applied ML', level: 'Predictive Modeling', badge: 'Applied' },
        { name: 'Pattern Recognition', level: 'Behavioral Distress Analysis', badge: 'Specialization' },
        { name: 'Data Modeling', level: 'Feature Engineering & Structuring', badge: 'Core' },
        { name: 'AI Architecture', level: 'System Design & Pipeline Flow', badge: 'Systems' }
      ]
    },
    {
      category: 'Arithmancy & Systems',
      icon: Layers,
      skills: [
        { name: 'Optimization Algorithms', level: 'Economic & Transit Cost Optimization', badge: 'Core' },
        { name: 'Git & GitHub', level: 'Open-Source Branching & PRs', badge: 'Collaboration' },
        { name: 'Modern Web / UI', level: 'Responsive & Thematic Engineering', badge: 'Frontend' },
        { name: 'Team Leadership', level: 'Hackathon Sprint Architecture', badge: 'Leadership' }
      ]
    }
  ];

  return (
    <section id="scholar" className="relative py-24 z-10">
      
      {/* Decorative Constellation Ribbon Divider */}
      <div className="max-w-4xl mx-auto px-4 mb-16 flex items-center justify-center gap-4 text-[#CD7F32]/50">
        <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#CD7F32]/40" />
        <span className="font-cinzel text-xs tracking-[0.3em] uppercase text-[#CD7F32] flex items-center gap-2">
          <span>✧</span> Scholar's Desk & Foundations <span>✧</span>
        </span>
        <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#CD7F32]/40" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1C2541]/70 border border-[#CD7F32]/30 text-xs font-cinzel text-[#E6C280] mb-3">
            <BookOpen className="w-3.5 h-3.5 text-[#48CAE4]" />
            <span>Academic Chamber & Intellectual Roots</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold text-[#FFF] mb-4">
            The Scholar’s Study & <span className="text-[#E6C280]">Core Foundations</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#8D99AE] leading-relaxed">
            Every grand tower rests upon an unshakeable bedrock of logic. Here lies the confluence of formal computer science training, rigorous mathematical inquiry, and the whimsical pursuits that nourish creative intellect.
          </p>
        </div>

        {/* Academic Foundation Feature Card */}
        <div className="mb-16 rounded-2xl glass-ravenclaw p-6 sm:p-8 relative overflow-hidden border border-[#CD7F32]/35 shadow-[0_10px_40px_rgba(5,8,17,0.7)]">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-[#48CAE4]/10 via-[#1C2541]/20 to-transparent rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-3">
                <span className="px-2.5 py-1 rounded bg-[#CD7F32]/20 border border-[#CD7F32]/50 text-[11px] font-cinzel font-bold text-[#F7E4B6]">
                  CURRENT ENROLLMENT
                </span>
                <span className="text-xs font-mono text-[#48CAE4]">B.Tech Class of 2029</span>
              </div>

              <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-[#FFF] mb-3">
                1st Year B.Tech Scholar in Computer Science & Artificial Intelligence / Machine Learning (CSE-AIML)
              </h3>

              <p className="font-sans text-sm sm:text-base text-[#E0E6ED]/90 leading-relaxed mb-4">
                Immersed in the foundational rigor of Computer Science: mastering memory management and low-level execution through <strong className="text-[#F7E4B6]">C</strong>, elegant algorithmic problem solving and rapid prototyping in <strong className="text-[#F7E4B6]">Python</strong>, and classical <strong className="text-[#F7E4B6]">Data Structures & Algorithms</strong>. Concurrently pushing forward into applied machine learning pipelines and mathematical modeling.
              </p>

              <div className="flex flex-wrap gap-2 text-xs font-mono">
                <span className="px-2.5 py-1 rounded-md bg-[#0B132B] border border-[#CD7F32]/30 text-[#E6C280]">
                  Python 3.x
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#0B132B] border border-[#CD7F32]/30 text-[#E6C280]">
                  C (Standard Library & Pointers)
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#0B132B] border border-[#CD7F32]/30 text-[#48CAE4]">
                  DSA Foundations
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#0B132B] border border-[#CD7F32]/30 text-[#48CAE4]">
                  Applied AI/ML Architectures
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#0B132B] border border-[#CD7F32]/30 text-[#E0E6ED]">
                  Computational Logic
                </span>
              </div>
            </div>

            {/* Academic Stat Runes */}
            <div className="lg:col-span-4 bg-[#070B16]/80 p-5 rounded-xl border border-[#CD7F32]/30 flex flex-col gap-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#CD7F32]/20">
                <span className="text-xs font-cinzel text-[#8D99AE]">Specialization Focus</span>
                <span className="text-xs font-semibold text-[#F7E4B6]">AI & Machine Learning</span>
              </div>
              <div className="flex items-center justify-between pb-3 border-b border-[#CD7F32]/20">
                <span className="text-xs font-cinzel text-[#8D99AE]">Problem-Solving Style</span>
                <span className="text-xs font-semibold text-[#48CAE4]">First-Principles & Empirical</span>
              </div>
              <div className="flex items-center justify-between pb-3 border-b border-[#CD7F32]/20">
                <span className="text-xs font-cinzel text-[#8D99AE]">Hackathon Experience</span>
                <span className="text-xs font-semibold text-[#E6C280]">SIH National Team Leader</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-cinzel text-[#8D99AE]">Open-Source Ethos</span>
                <span className="text-xs font-semibold text-[#CD7F32]">Collaborative Contributor</span>
              </div>
            </div>

          </div>
        </div>

        {/* Technical Proficiency Clusters */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <Sparkles className="w-5 h-5 text-[#E6C280]" />
            <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-[#F7E4B6]">
              Arcane Technical Grimoire
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {skillClusters.map((cluster, i) => {
              const IconComp = cluster.icon;
              return (
                <div
                  key={i}
                  className="rounded-xl glass-ravenclaw p-6 border border-[#CD7F32]/30 hover:border-[#CD7F32]/70 transition-all duration-300 group hover:-translate-y-1"
                >
                  <div className="flex items-center gap-3 mb-5 pb-3 border-b border-[#CD7F32]/20">
                    <div className="p-2.5 rounded-lg bg-[#1C2541] border border-[#CD7F32]/40 text-[#E6C280] group-hover:text-[#48CAE4] transition-colors">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-cinzel font-bold text-base text-[#FFF]">
                        {cluster.category}
                      </h4>
                      <span className="text-[10px] font-mono text-[#8D99AE]">Cluster #{i + 1}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {cluster.skills.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-2.5 rounded-lg bg-[#070B16]/60 border border-[#CD7F32]/20 hover:border-[#48CAE4]/40 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-semibold text-[#E0E6ED] font-mono">
                            {skill.name}
                          </span>
                          <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-[#1C2541] text-[#E6C280] border border-[#CD7F32]/30">
                            {skill.badge}
                          </span>
                        </div>
                        <p className="text-[11px] font-sans text-[#8D99AE]">
                          {skill.level}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* House Pastimes: Whimsical Spell Cards / Enchanted Books */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-cinzel uppercase tracking-[0.2em] text-[#CD7F32]">
              Enchanted Leisure & Creative Pursuits
            </span>
            <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#FFF] mt-1 mb-2">
              House Pastimes & Spell Cards
            </h3>
            <p className="text-xs sm:text-sm text-[#8D99AE] font-sans">
              "A true Ravenclaw exercises not only the mind through algorithms, but feeds the soul through rhythm, athletics, literature, and art."
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pastimes.map((card) => {
              const isSelected = activeSpellCard === card.id;

              return (
                <div
                  key={card.id}
                  onClick={() => setActiveSpellCard(isSelected ? null : card.id)}
                  className={`cursor-pointer rounded-2xl transition-all duration-300 relative group overflow-hidden flex flex-col justify-between ${
                    isSelected
                      ? 'parchment-card scale-[1.02] border-2 border-[#CD7F32]'
                      : 'glass-ravenclaw hover:border-[#CD7F32]/70 hover:-translate-y-1.5'
                  }`}
                  style={{
                    minHeight: '380px'
                  }}
                >
                  {/* Subtle Card Glow / Header */}
                  <div className="p-5">
                    
                    {/* Spell Header Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl filter drop-shadow">{card.icon}</span>
                      <span
                        className={`text-[10px] font-cinzel font-semibold tracking-wider px-2 py-0.5 rounded-full border ${
                          isSelected
                            ? 'bg-[#1A1713]/10 text-[#593E1D] border-[#8C5424]/40'
                            : 'bg-[#1C2541]/80 text-[#E6C280] border-[#CD7F32]/40'
                        }`}
                      >
                        {card.incantation}
                      </span>
                    </div>

                    <h4
                      className={`font-cinzel text-lg font-bold mb-1 transition-colors ${
                        isSelected ? 'text-[#1A1713]' : 'text-[#FFF] group-hover:text-[#F7E4B6]'
                      }`}
                    >
                      {card.title}
                    </h4>

                    <span
                      className={`text-xs font-cinzel block mb-3 font-semibold ${
                        isSelected ? 'text-[#8C5424]' : 'text-[#48CAE4]'
                      }`}
                    >
                      {card.subtitle}
                    </span>

                    <p
                      className={`text-xs font-sans leading-relaxed mb-4 ${
                        isSelected ? 'text-[#3E3832]' : 'text-[#8D99AE]'
                      }`}
                    >
                      {card.description}
                    </p>

                    {/* Arcane Attributes */}
                    <div
                      className={`p-3 rounded-xl mb-3 border ${
                        isSelected
                          ? 'bg-[#E3D4B4]/60 border-[#8C5424]/30'
                          : 'bg-[#070B16]/60 border-[#CD7F32]/20'
                      }`}
                    >
                      <span
                        className={`block text-[9px] font-cinzel uppercase tracking-wider mb-2 ${
                          isSelected ? 'text-[#593E1D]' : 'text-[#8D99AE]'
                        }`}
                      >
                        Resonance Matrix
                      </span>
                      <div className="space-y-1.5">
                        {card.arcaneStats.map((stat, sIdx) => (
                          <div key={sIdx} className="flex justify-between items-center text-[10px] font-mono">
                            <span className={isSelected ? 'text-[#3E3832]' : 'text-[#E0E6ED]'}>
                              {stat.label}
                            </span>
                            <span
                              className={`font-bold ${
                                isSelected ? 'text-[#8C5424]' : 'text-[#48CAE4]'
                              }`}
                            >
                              {stat.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Proverb / Quote */}
                    <p
                      className={`font-cormorant italic text-xs leading-relaxed ${
                        isSelected ? 'text-[#593E1D]' : 'text-[#E6C280]/90'
                      }`}
                    >
                      {card.quote}
                    </p>
                  </div>

                  {/* Card Bottom Banner */}
                  <div
                    className={`px-5 py-2.5 text-[10px] font-cinzel flex items-center justify-between border-t ${
                      isSelected
                        ? 'border-[#8C5424]/30 text-[#8C5424] bg-[#EDE2C7]/60'
                        : 'border-[#CD7F32]/20 text-[#8D99AE] bg-[#070B16]/40'
                    }`}
                  >
                    <span>{isSelected ? 'Active Spell Tome' : 'Click to Examine'}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
