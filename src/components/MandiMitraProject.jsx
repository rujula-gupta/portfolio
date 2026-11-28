import React, { useState } from 'react';
import { 
  Sprout, Scale, GitPullRequest, GitBranch, ArrowRight, 
  Sparkles, Layers, Info, CheckCircle2, ChevronRight
} from 'lucide-react';

export default function MandiMitraProject() {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'scenario' | 'phases'

  const scenarioMarkets = [
    {
      id: 'A',
      name: 'Market A (Local Mandi)',
      distance: '5 km away',
      price: '₹20 / kg',
      gross: '₹2,000',
      transport: '−₹100',
      net: '₹1,900',
      status: 'Convenient / Lower Yield',
      isOptimal: false
    },
    {
      id: 'B',
      name: 'Market B (District Hub)',
      distance: '15 km away',
      price: '₹25 / kg',
      gross: '₹2,500',
      transport: '−₹300',
      net: '₹2,200',
      status: 'Optimal Strategy Choice',
      isOptimal: true
    },
    {
      id: 'C',
      name: 'Market C (Apex Mandi)',
      distance: '25 km away',
      price: '₹30 / kg',
      gross: '₹3,000',
      transport: '−₹800',
      net: '₹2,200',
      status: 'Punishing Transit Penalty',
      isOptimal: false
    }
  ];

  const phases = [
    {
      step: '01',
      title: 'Problem Deconstruction',
      desc: 'Dissected farmer economic bottlenecks caused by price-versus-transport opacity. Identified how deceptive "high rates" in distant markets often lure farmers into net-negative journeys due to unchecked transportation and vehicle overheads.'
    },
    {
      step: '02',
      title: 'Parameter Isolation',
      desc: 'Isolated and modeled the three core variables: geographical coordinates/transit distance, real-time mandi spot prices, and perishable vehicle transit overhead.'
    },
    {
      step: '03',
      title: 'Optimization Logic',
      desc: 'Formulated algorithmic comparison models prioritizing actual take-home revenue over surface market rates, penalizing excessive haulage when net returns tie.'
    },
    {
      step: '04',
      title: 'Ranking Engine',
      desc: 'Surfaced prioritized, human-readable market recommendations for end-users, highlighting optimal hubs with clear financial breakdowns and distance metrics.'
    },
    {
      step: '05',
      title: 'Open-Source Collaboration',
      desc: 'Navigated an established GitHub codebase, managed feature branches, authored modular Python functions, and collaborated smoothly through Pull Requests and reviews.'
    }
  ];

  return (
    <div className="rounded-2xl glass-ravenclaw p-6 sm:p-8 lg:p-10 border border-[#CD7F32]/50 shadow-[0_12px_45px_rgba(5,8,17,0.8)] relative overflow-hidden">
      
      {/* Background Starlight Amber Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#CD7F32]/15 via-[#1C2541]/30 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Project Banner Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-[#CD7F32]/25">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1C2541] to-[#0B132B] border border-[#CD7F32]/70 flex items-center justify-center text-[#E6C280] shadow-[0_0_20px_rgba(205,127,50,0.3)]">
            <Sprout className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#CD7F32]/20 border border-[#CD7F32]/60 text-[10px] font-cinzel font-bold text-[#F7E4B6]">
                🌐 HACKTOBERFEST CONTRIBUTION
              </span>
              <span className="text-xs font-mono text-[#E6C280]">Open-Source & Optimization Contributor</span>
            </div>
            <h3 className="font-cinzel text-xl sm:text-2xl lg:text-3xl font-bold text-[#FFF] mt-1">
              MANDI-MITRA (Market-Friend)
            </h3>
          </div>
        </div>

        <div className="px-3 py-1.5 rounded-lg bg-[#070B16] border border-[#CD7F32]/40 text-right">
          <span className="block text-[10px] font-cinzel text-[#8D99AE] uppercase">Thematic Archetype</span>
          <span className="text-xs font-cinzel font-semibold text-[#48CAE4]">
            Arithmancy & Agricultural Logistics
          </span>
        </div>
      </div>

      {/* Problem & Solution Brief */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="p-5 rounded-xl bg-[#070B16]/75 border-l-4 border-l-[#CD7F32] border-y border-r border-[#CD7F32]/20">
          <h4 className="font-cinzel text-xs font-bold uppercase tracking-wider text-[#CD7F32] mb-2 flex items-center gap-2">
            <span>🌾</span> The Dilemma: Transportation Opacity
          </h4>
          <p className="font-sans text-xs sm:text-sm text-[#E0E6ED]/85 leading-relaxed">
            Farmers struggle to determine the most profitable marketplace (mandi) to sell produce. While distant markets may offer higher prices per kg, exorbitant transportation expenses often wipe out the extra profit, leaving farmers with lower net income despite exhausting travel.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[#070B16]/75 border-l-4 border-l-[#E6C280] border-y border-r border-[#E6C280]/20">
          <h4 className="font-cinzel text-xs font-bold uppercase tracking-wider text-[#E6C280] mb-2 flex items-center gap-2">
            <span>⚖️</span> The Core Solution: Net Profit Optimization
          </h4>
          <p className="font-sans text-xs sm:text-sm text-[#E0E6ED]/85 leading-relaxed">
            A GitHub-based application that optimizes net farmer earnings by calculating real profit after factoring in geographic distance and transit expenses, replacing guesswork with data-driven decision making and protecting agricultural livelihoods.
          </p>
        </div>
      </div>

      {/* Core Arithmancy Formula Card */}
      <div className="mb-8 p-5 sm:p-6 rounded-xl bg-gradient-to-r from-[#1C2541]/90 via-[#0B132B] to-[#1C2541]/90 border border-[#CD7F32] shadow-[0_0_20px_rgba(205,127,50,0.2)] text-center">
        <span className="text-[10px] font-cinzel font-bold tracking-[0.25em] text-[#CD7F32] uppercase block mb-1">
          THE ARITHMANCY LOGIC
        </span>
        <div className="py-1.5 inline-block">
          <span className="font-mono text-base sm:text-xl md:text-2xl font-bold text-[#F7E4B6] tracking-wide">
            Net Profit = (Market Price × Quantity) − Transportation Cost
          </span>
        </div>
        <p className="text-xs font-cormorant italic text-[#E0E6ED]/80 mt-1">
          "Prioritizing true net take-home earnings over surface price tags to protect smallholder farmer economics."
        </p>
      </div>

      {/* Interactive Tabs: Case Study Scenario vs 5-Phase Approach */}
      <div className="flex border-b border-[#CD7F32]/25 mb-6 gap-2 sm:gap-4 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 font-cinzel text-xs sm:text-sm font-semibold rounded-t-lg transition-all flex items-center gap-2 border-b-2 whitespace-nowrap ${
            activeTab === 'overview'
              ? 'text-[#F7E4B6] border-[#E6C280] bg-[#1C2541]/50'
              : 'text-[#8D99AE] border-transparent hover:text-[#E0E6ED]'
          }`}
        >
          <Scale className="w-4 h-4 text-[#E6C280]" />
          <span>Case Study & Market Scenario</span>
        </button>

        <button
          onClick={() => setActiveTab('phases')}
          className={`px-4 py-2 font-cinzel text-xs sm:text-sm font-semibold rounded-t-lg transition-all flex items-center gap-2 border-b-2 whitespace-nowrap ${
            activeTab === 'phases'
              ? 'text-[#F7E4B6] border-[#E6C280] bg-[#1C2541]/50'
              : 'text-[#8D99AE] border-transparent hover:text-[#E0E6ED]'
          }`}
        >
          <GitBranch className="w-4 h-4 text-[#48CAE4]" />
          <span>My 5-Phase Engineering Approach</span>
        </button>
      </div>

      {/* Tab 1: Case Study Scenario */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <p className="text-xs sm:text-sm text-[#8D99AE] font-sans">
              Illustrative test scenario: <strong className="text-[#F7E4B6]">100 kg Tomatoes</strong> evaluated across three regional market options:
            </p>
            <span className="text-xs font-mono text-[#E6C280] hidden sm:inline">Batch Size: 100 kg</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {scenarioMarkets.map((m) => (
              <div
                key={m.id}
                className={`rounded-xl p-5 border transition-all relative flex flex-col justify-between ${
                  m.isOptimal
                    ? 'bg-[#1C2541]/90 border-[#E6C280] shadow-[0_0_20px_rgba(230,194,128,0.2)]'
                    : 'bg-[#070B16]/70 border-[#CD7F32]/25'
                }`}
              >
                {m.isOptimal && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gradient-to-r from-[#CD7F32] via-[#E6C280] to-[#CD7F32] text-[#070B16] text-[10px] font-cinzel font-bold uppercase tracking-wider flex items-center gap-1 shadow">
                    <Sparkles className="w-3 h-3 text-[#070B16]" />
                    <span>Optimal Choice</span>
                  </div>
                )}

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-cinzel font-bold text-[#CD7F32]">
                      MARKET {m.id}
                    </span>
                    <span className="text-xs font-mono text-[#8D99AE]">
                      {m.distance}
                    </span>
                  </div>

                  <h5 className="font-cinzel text-base font-bold text-[#FFF] mb-3">
                    {m.name}
                  </h5>

                  <div className="space-y-1.5 py-2.5 border-y border-[#CD7F32]/20 mb-3 text-xs font-mono">
                    <div className="flex justify-between text-[#8D99AE]">
                      <span>Offered Price:</span>
                      <span className="text-[#FFF] font-semibold">{m.price}</span>
                    </div>
                    <div className="flex justify-between text-[#8D99AE]">
                      <span>Gross Revenue:</span>
                      <span className="text-[#48CAE4]">{m.gross}</span>
                    </div>
                    <div className="flex justify-between text-[#8D99AE]">
                      <span>Transit Cost:</span>
                      <span className="text-[#EF4444]">{m.transport}</span>
                    </div>
                  </div>
                </div>

                <div className={`p-3 rounded-lg text-center ${m.isOptimal ? 'bg-[#070B16] border border-[#E6C280]' : 'bg-[#0B132B]/60'}`}>
                  <span className="text-[10px] font-cinzel text-[#8D99AE] uppercase block">
                    Net Take-Home Earnings
                  </span>
                  <span className={`text-xl font-mono font-bold ${m.isOptimal ? 'text-[#F7E4B6]' : 'text-[#E0E6ED]'}`}>
                    {m.net}
                  </span>
                  <span className="block text-[10px] text-[#CD7F32] mt-0.5">
                    {m.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Strategic Insight Takeaway */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#0F1934] border-l-4 border-l-[#E6C280] border-y border-r border-[#CD7F32]/30 flex items-start gap-3">
            <Info className="w-5 h-5 text-[#E6C280] shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm font-sans text-[#E0E6ED]">
              <strong className="text-[#F7E4B6] font-cinzel block text-sm mb-1">
                The Ravenclaw Strategic Insight: Why Market B is the Smarter Choice
              </strong>
              <p className="leading-relaxed text-[#E0E6ED]/90">
                Notice that both <strong className="text-[#FFF]">Market B (15 km)</strong> and <strong className="text-[#FFF]">Market C (25 km)</strong> yield an identical net profit of <strong className="text-[#F7E4B6]">₹2,200</strong>! While Market C advertises a tempting ₹30/kg, its ₹800 transport toll completely swallows the surplus. Market B achieves the same net earnings while saving the farmer <strong className="text-[#48CAE4]">10 additional kilometers of fuel cost, driver fatigue, and perishable spoilage risk</strong>.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: 5-Phase Problem Solving Approach */}
      {activeTab === 'phases' && (
        <div className="space-y-4">
          <p className="text-xs sm:text-sm text-[#8D99AE] font-sans mb-4">
            Structured contribution approach adopted during the open-source engineering lifecycle:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {phases.map((ph, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[#070B16]/75 border border-[#CD7F32]/30 hover:border-[#E6C280] transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold text-[#E6C280]">
                    PHASE {ph.step}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#48CAE4]" />
                </div>
                <h5 className="font-cinzel text-sm font-bold text-[#FFF] mb-2">
                  {ph.title}
                </h5>
                <p className="text-xs font-sans text-[#E0E6ED]/80 leading-relaxed">
                  {ph.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Project Footer Tech Badges */}
      <div className="mt-8 pt-6 border-t border-[#CD7F32]/20 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {['Python/Backend Logic', 'Optimization Algorithms', 'Location APIs', 'Data Structuring', 'Git & GitHub'].map((tag, tIdx) => (
            <span
              key={tIdx}
              className="px-3 py-1 rounded-md bg-[#0F1934] border border-[#CD7F32]/30 text-xs font-mono text-[#48CAE4]"
            >
              #{tag}
            </span>
          ))}
        </div>

        <span className="text-xs font-cinzel text-[#E6C280] flex items-center gap-1.5">
          <GitPullRequest className="w-3.5 h-3.5 text-[#48CAE4]" /> Merged Open-Source Contribution
        </span>
      </div>

    </div>
  );
}
