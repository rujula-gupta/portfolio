import React, { useState } from 'react';
import { Scroll, Sparkles } from 'lucide-react';
import MentalHealthProject from './MentalHealthProject';
import MandiMitraProject from './MandiMitraProject';

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'ai' | 'opensource'

  return (
    <section id="projects" className="relative py-24 z-10">
      
      {/* Decorative Constellation Ribbon Divider */}
      <div className="max-w-4xl mx-auto px-4 mb-16 flex items-center justify-center gap-4 text-[#CD7F32]/50">
        <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#CD7F32]/40" />
        <span className="font-cinzel text-xs tracking-[0.3em] uppercase text-[#CD7F32] flex items-center gap-2">
          <span>✧</span> The Chamber of Projects • Enchanted Archives <span>✧</span>
        </span>
        <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#CD7F32]/40" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1C2541]/70 border border-[#CD7F32]/30 text-xs font-cinzel text-[#E6C280] mb-3">
            <Scroll className="w-3.5 h-3.5 text-[#48CAE4]" />
            <span>Curated Grimoires of Code & Impact</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold text-[#FFF] mb-4">
            The Chamber of Projects & <span className="text-[#E6C280]">Enchanted Archives</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#8D99AE] leading-relaxed">
            Case studies in applied engineering: where machine learning models address complex emotional trauma in national hackathons, and algorithmic arithmancy optimizes real-world agricultural economics.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
          <div className="flex items-center gap-2 bg-[#0F1934]/70 p-1.5 rounded-xl border border-[#CD7F32]/30">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-4 py-1.5 rounded-lg text-xs font-cinzel font-semibold transition-all ${
                activeFilter === 'all'
                  ? 'bg-gradient-to-r from-[#1C2541] to-[#0B132B] text-[#F7E4B6] border border-[#CD7F32]'
                  : 'text-[#8D99AE] hover:text-[#E0E6ED]'
              }`}
            >
              All Archives (2)
            </button>
            <button
              onClick={() => setActiveFilter('ai')}
              className={`px-4 py-1.5 rounded-lg text-xs font-cinzel font-semibold transition-all ${
                activeFilter === 'ai'
                  ? 'bg-gradient-to-r from-[#1C2541] to-[#0B132B] text-[#48CAE4] border border-[#48CAE4]/60'
                  : 'text-[#8D99AE] hover:text-[#E0E6ED]'
              }`}
            >
              AI & Mental Health
            </button>
            <button
              onClick={() => setActiveFilter('opensource')}
              className={`px-4 py-1.5 rounded-lg text-xs font-cinzel font-semibold transition-all ${
                activeFilter === 'opensource'
                  ? 'bg-gradient-to-r from-[#1C2541] to-[#0B132B] text-[#E6C280] border border-[#CD7F32]'
                  : 'text-[#8D99AE] hover:text-[#E0E6ED]'
              }`}
            >
              Arithmancy & Open Source
            </button>
          </div>

          <div className="text-xs font-mono text-[#8D99AE]">
            <span>Showing: {activeFilter === 'all' ? '2 of 2 Case Studies' : '1 of 2 Case Studies'}</span>
          </div>
        </div>

        {/* Project 1: SIH Mental Health Monitoring */}
        {(activeFilter === 'all' || activeFilter === 'ai') && (
          <div className="mb-16">
            <MentalHealthProject />
          </div>
        )}

        {/* Project 2: MANDI-MITRA Optimization */}
        {(activeFilter === 'all' || activeFilter === 'opensource') && (
          <div>
            <MandiMitraProject />
          </div>
        )}

      </div>
    </section>
  );
}
