import React, { useState } from 'react';
import { 
  Brain, Shield, Crown, MapPin, Users, Mic, Activity, 
  ChevronDown, ChevronUp, Sparkles, CheckCircle2, ArrowRight, Layers, Lock
} from 'lucide-react';

export default function MentalHealthProject() {
  const [activeTab, setActiveTab] = useState('architecture'); // 'architecture' | 'leadership' | 'impact'
  const [activeStep, setActiveStep] = useState(0);

  const pipelineSteps = [
    {
      title: '1. Behavioral Signal Ingestion',
      subtitle: 'Passive & Active Indicators',
      icon: Activity,
      desc: 'Ingests multidimensional behavioral indicators (speech cadence, linguistic sentiment markers, sleep disruption patterns) under strict user consent and client-side encryption.',
      detail: 'Focuses on non-invasive markers to ensure zero compromise of victim privacy while capturing early subtle deviations from baseline behavior.'
    },
    {
      title: '2. Pattern Recognition Engine',
      subtitle: 'Contextual AI Embeddings',
      icon: Brain,
      desc: 'Evaluates temporal fluctuations rather than isolated outbursts. Uses adaptive NLP embeddings to isolate trauma-induced delayed distress markers.',
      detail: 'Differentiates between acute situational stress and deep-seated trauma escalation patterns using specialized psychological vector models.'
    },
    {
      title: '3. Predictive Escalation Matrix',
      subtitle: 'Early Severity Scoring',
      icon: Shield,
      desc: 'Calculates dynamic risk probability scores before crisis culmination, generating proactive alerts for the victim’s chosen care circle.',
      detail: 'Replaces conventional reactive reporting with proactive early warning thresholds, buying critical intervention hours.'
    },
    {
      title: '4. Autonomous Support Gateway',
      subtitle: 'Empathetic Action Pathways',
      icon: Lock,
      desc: 'Dispatches non-intrusive de-escalation micro-interventions or bridges the individual directly with certified psychological aid and emergency response.',
      detail: 'Empowers the user with self-soothing prompts, trusted contact pings, and tele-counseling access based on the severity vector.'
    }
  ];

  const leadershipPillars = [
    {
      icon: Crown,
      title: 'Team Leadership',
      subtitle: 'Spearheaded Multidisciplinary Squad',
      desc: 'Orchestrated a cross-functional hackathon team of machine learning enthusiasts, frontend developers, and domain researchers across grueling 36-hour sprint cycles with relentless morale.'
    },
    {
      icon: MapPin,
      title: 'Milestone & Task Architecture',
      subtitle: 'Sprint Scoping & Technical Ownership',
      desc: 'Decomposed the complex trauma problem statement into granular 4-hour deliverables. Assigned clear domain ownership and ensured continuous integration without merge collisions.'
    },
    {
      icon: Users,
      title: 'Collaboration Under Pressure',
      subtitle: 'Conflict Resolution & Technical Debates',
      desc: 'Moderated high-intensity architectural disagreements regarding model complexity versus latency. Steered the team toward a lightweight, privacy-preserving hybrid framework.'
    },
    {
      icon: Mic,
      title: 'Pitch Delivery & Defense',
      subtitle: 'Defending Complex AI to Evaluators',
      desc: 'Authored and delivered the final presentation to senior national judges, translating dense predictive analytics and algorithmic mechanics into a compelling narrative of human salvation.'
    }
  ];

  return (
    <div className="rounded-2xl glass-ravenclaw p-6 sm:p-8 lg:p-10 border border-[#CD7F32]/50 shadow-[0_12px_45px_rgba(5,8,17,0.8)] relative overflow-hidden">
      
      {/* Background Spectral Nebula Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#48CAE4]/15 via-[#1C2541]/30 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Project Banner Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-[#CD7F32]/25">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1C2541] to-[#0B132B] border border-[#48CAE4]/60 flex items-center justify-center text-[#48CAE4] shadow-[0_0_20px_rgba(72,202,228,0.3)]">
            <Brain className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#E6C280]/20 border border-[#CD7F32]/60 text-[10px] font-cinzel font-bold text-[#F7E4B6]">
                🏆 SMART INDIA HACKATHON
              </span>
              <span className="text-xs font-mono text-[#48CAE4]">Team Leader & Architect</span>
            </div>
            <h3 className="font-cinzel text-xl sm:text-2xl lg:text-3xl font-bold text-[#FFF] mt-1">
              AI-Powered Dynamic Mental Health Monitoring & Distress Prediction System
            </h3>
          </div>
        </div>

        <div className="px-3 py-1.5 rounded-lg bg-[#070B16] border border-[#CD7F32]/40 text-right">
          <span className="block text-[10px] font-cinzel text-[#8D99AE] uppercase">Thematic Archetype</span>
          <span className="text-xs font-cinzel font-semibold text-[#E6C280]">
            Computational Empathy & Mind-Defense
          </span>
        </div>
      </div>

      {/* Problem & Vision Two-Column Brief */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="p-5 rounded-xl bg-[#070B16]/75 border-l-4 border-l-[#CD7F32] border-y border-r border-[#CD7F32]/20">
          <h4 className="font-cinzel text-xs font-bold uppercase tracking-wider text-[#CD7F32] mb-2 flex items-center gap-2">
            <span>⚔️</span> The Crucible: Problem Statement
          </h4>
          <p className="font-sans text-xs sm:text-sm text-[#E0E6ED]/85 leading-relaxed">
            Victims of atrocities and severe trauma frequently endure delayed distress manifestation, profound psychological isolation, and severely limited access to timely psychiatric intervention. Conventional monitoring approaches are overwhelmingly reactive, failing to predict crisis escalation before catastrophic trauma unfolds.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[#070B16]/75 border-l-4 border-l-[#48CAE4] border-y border-r border-[#48CAE4]/20">
          <h4 className="font-cinzel text-xs font-bold uppercase tracking-wider text-[#48CAE4] mb-2 flex items-center gap-2">
            <span>✨</span> The Aegis: Vision & Proposed Solution
          </h4>
          <p className="font-sans text-xs sm:text-sm text-[#E0E6ED]/85 leading-relaxed">
            Conceptualized a dynamic, privacy-conscious monitoring framework utilizing adaptive behavioral indicators and AI pattern recognition to detect emotional distress escalation early. By forecasting acute deterioration, the system builds an immediate, dignified bridge to clinical and emergency intervention pathways.
          </p>
        </div>
      </div>

      {/* Interactive Tabs: Architecture vs Leadership vs Learnings */}
      <div className="flex border-b border-[#CD7F32]/25 mb-6 gap-2 sm:gap-4 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab('architecture')}
          className={`px-4 py-2 font-cinzel text-xs sm:text-sm font-semibold rounded-t-lg transition-all flex items-center gap-2 border-b-2 whitespace-nowrap ${
            activeTab === 'architecture'
              ? 'text-[#F7E4B6] border-[#E6C280] bg-[#1C2541]/50'
              : 'text-[#8D99AE] border-transparent hover:text-[#E0E6ED]'
          }`}
        >
          <Layers className="w-4 h-4 text-[#48CAE4]" />
          <span>Predictive AI Pipeline</span>
        </button>

        <button
          onClick={() => setActiveTab('leadership')}
          className={`px-4 py-2 font-cinzel text-xs sm:text-sm font-semibold rounded-t-lg transition-all flex items-center gap-2 border-b-2 whitespace-nowrap ${
            activeTab === 'leadership'
              ? 'text-[#F7E4B6] border-[#E6C280] bg-[#1C2541]/50'
              : 'text-[#8D99AE] border-transparent hover:text-[#E0E6ED]'
          }`}
        >
          <Crown className="w-4 h-4 text-[#E6C280]" />
          <span>Leadership & Coordination Showcase</span>
        </button>

        <button
          onClick={() => setActiveTab('impact')}
          className={`px-4 py-2 font-cinzel text-xs sm:text-sm font-semibold rounded-t-lg transition-all flex items-center gap-2 border-b-2 whitespace-nowrap ${
            activeTab === 'impact'
              ? 'text-[#F7E4B6] border-[#E6C280] bg-[#1C2541]/50'
              : 'text-[#8D99AE] border-transparent hover:text-[#E0E6ED]'
          }`}
        >
          <Sparkles className="w-4 h-4 text-[#CD7F32]" />
          <span>Learnings & Ethics</span>
        </button>
      </div>

      {/* Tab Content 1: Interactive Predictive Pipeline */}
      {activeTab === 'architecture' && (
        <div className="space-y-6">
          <p className="text-xs sm:text-sm text-[#8D99AE] font-sans">
            Click through the 4-stage pipeline below to inspect how behavioral signals transform into early predictive interventions:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {pipelineSteps.map((step, idx) => {
              const StepIcon = step.icon;
              const isSelected = activeStep === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`p-4 rounded-xl cursor-pointer border transition-all duration-300 ${
                    isSelected
                      ? 'bg-[#1C2541] border-[#48CAE4] shadow-[0_0_20px_rgba(72,202,228,0.3)] scale-[1.02]'
                      : 'bg-[#070B16]/60 border-[#CD7F32]/25 hover:border-[#CD7F32]/60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div
                      className={`p-2 rounded-lg ${
                        isSelected ? 'bg-[#48CAE4] text-[#070B16]' : 'bg-[#0F1934] text-[#48CAE4]'
                      }`}
                    >
                      <StepIcon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-mono text-[#E6C280]">0{idx + 1}</span>
                  </div>
                  <h5 className="font-cinzel text-xs sm:text-sm font-bold text-[#FFF] mb-0.5">
                    {step.title}
                  </h5>
                  <span className="text-[10px] font-sans text-[#48CAE4] block mb-2">
                    {step.subtitle}
                  </span>
                  <p className="text-[11px] font-sans text-[#8D99AE] line-clamp-2">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Detailed View for Active Step */}
          <div className="p-5 rounded-xl bg-[#0F1934]/70 border border-[#48CAE4]/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-cinzel uppercase tracking-widest text-[#48CAE4] block mb-1">
                Deep Dive: Stage {activeStep + 1} Pipeline Mechanics
              </span>
              <h4 className="font-cinzel text-base font-bold text-[#FFF] mb-2">
                {pipelineSteps[activeStep].title} — {pipelineSteps[activeStep].subtitle}
              </h4>
              <p className="text-xs sm:text-sm font-sans text-[#E0E6ED] leading-relaxed mb-2">
                {pipelineSteps[activeStep].desc}
              </p>
              <p className="text-xs font-sans text-[#E6C280] italic">
                💡 {pipelineSteps[activeStep].detail}
              </p>
            </div>

            <div className="shrink-0 flex items-center gap-2">
              <span className="text-xs font-mono text-[#8D99AE]">Step {activeStep + 1} of 4</span>
              <button
                onClick={() => setActiveStep((activeStep + 1) % 4)}
                className="px-3 py-1.5 rounded-lg bg-[#1C2541] border border-[#CD7F32]/50 text-xs font-cinzel text-[#F7E4B6] hover:border-[#48CAE4] flex items-center gap-1.5"
              >
                <span>Next Stage</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab Content 2: Leadership & Coordination Showcase */}
      {activeTab === 'leadership' && (
        <div className="space-y-6">
          <p className="text-xs sm:text-sm text-[#8D99AE] font-sans">
            Smart India Hackathon is as much an arena of human endurance and leadership as technical acuity. Key leadership pillars demonstrated:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {leadershipPillars.map((pillar, pIdx) => {
              const PillarIcon = pillar.icon;
              return (
                <div
                  key={pIdx}
                  className="p-5 rounded-xl bg-[#070B16]/70 border border-[#CD7F32]/30 hover:border-[#CD7F32]/70 transition-all group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2.5 rounded-lg bg-[#1C2541] border border-[#CD7F32]/50 text-[#E6C280] group-hover:scale-110 transition-transform">
                      <PillarIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="font-cinzel text-sm sm:text-base font-bold text-[#FFF]">
                        {pillar.title}
                      </h5>
                      <span className="text-[11px] font-sans text-[#48CAE4]">
                        {pillar.subtitle}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm font-sans text-[#E0E6ED]/80 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab Content 3: Key Learnings & Ethical Foundation */}
      {activeTab === 'impact' && (
        <div className="p-6 rounded-xl bg-[#070B16]/80 border border-[#CD7F32]/30 space-y-4">
          <h4 className="font-cinzel text-base font-bold text-[#F7E4B6]">
            Architectural Insights & Ethical AI Scoping
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm font-sans text-[#E0E6ED]/85">
            <div className="p-3.5 rounded-lg bg-[#0F1934]/60 border border-[#CD7F32]/20">
              <span className="font-cinzel font-bold text-[#48CAE4] block mb-1">
                Empathetic AI Solution Modeling
              </span>
              Designing algorithms that prioritize human dignity, avoiding insensitive false alarms, and ensuring victim autonomy remains paramount.
            </div>
            <div className="p-3.5 rounded-lg bg-[#0F1934]/60 border border-[#CD7F32]/20">
              <span className="font-cinzel font-bold text-[#E6C280] block mb-1">
                Rapid Problem Scoping
              </span>
              Deconstructing massive, emotionally charged societal challenges into testable, deployable machine learning modules within 36 hours.
            </div>
            <div className="p-3.5 rounded-lg bg-[#0F1934]/60 border border-[#CD7F32]/20">
              <span className="font-cinzel font-bold text-[#CD7F32] block mb-1">
                High-Stakes Technical Pitching
              </span>
              Communicating complex mathematical loss functions and architecture topologies succinctly to an interdisciplinary jury of experts.
            </div>
            <div className="p-3.5 rounded-lg bg-[#0F1934]/60 border border-[#CD7F32]/20">
              <span className="font-cinzel font-bold text-[#FFF] block mb-1">
                Privacy-Preserving Edge Inference
              </span>
              Structuring models so raw emotional and vocal telemetry never leaves the user’s local perimeter without active consent tokens.
            </div>
          </div>
        </div>
      )}

      {/* Project Footer Tech Badges */}
      <div className="mt-8 pt-6 border-t border-[#CD7F32]/20 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {['AI/ML', 'Predictive Analytics', 'Mental Health Tech', 'Team Leadership', 'System Architecture', 'Ethical AI'].map((tag, tIdx) => (
            <span
              key={tIdx}
              className="px-3 py-1 rounded-md bg-[#0F1934] border border-[#CD7F32]/30 text-xs font-mono text-[#E6C280]"
            >
              #{tag}
            </span>
          ))}
        </div>

        <span className="text-xs font-cinzel text-[#48CAE4] flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#E6C280]" /> Verified Hackathon Architecture
        </span>
      </div>

    </div>
  );
}
