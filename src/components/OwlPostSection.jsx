import React, { useState } from 'react';
import { Feather, Send, Mail, CheckCircle2, Sparkles, MapPin, Compass } from 'lucide-react';
import confetti from 'canvas-confetti';
import RavenclawCrest from './RavenclawCrest';
import { playQuillSound, playWaxSealSound } from './AmbientSoundController';

const GithubIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
  </svg>
);

const LinkedinIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

export default function OwlPostSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isDispatched, setIsDispatched] = useState(false);

  const handleInputChange = (field, val) => {
    playQuillSound();
    setFormData((prev) => ({ ...prev, [field]: val }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    playWaxSealSound();

    confetti({
      particleCount: 65,
      spread: 85,
      origin: { y: 0.75 },
      colors: ['#CD7F32', '#E6C280', '#48CAE4', '#F7E4B6', '#8C5424'],
      shapes: ['star', 'circle']
    });

    setIsDispatched(true);
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', message: '' });
    setIsDispatched(false);
  };

  return (
    <section id="contact" className="relative py-24 z-10">
      
      {/* Decorative Constellation Ribbon Divider */}
      <div className="max-w-4xl mx-auto px-4 mb-16 flex items-center justify-center gap-4 text-[#CD7F32]/50">
        <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#CD7F32]/40" />
        <span className="font-cinzel text-xs tracking-[0.3em] uppercase text-[#CD7F32] flex items-center gap-2">
          <span>✧</span> The Owl Post • Hogwarts Acceptance Courier <span>✧</span>
        </span>
        <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#CD7F32]/40" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1C2541]/70 border border-[#CD7F32]/30 text-xs font-cinzel text-[#E6C280] mb-3">
            <Feather className="w-3.5 h-3.5 text-[#E6C280]" />
            <span>Avian Courier & Direct Transmission</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold text-[#FFF] mb-4">
            Dispatch an Owl to <span className="text-[#E6C280]">Rujula Gupta</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#8D99AE] leading-relaxed">
            Inscribe your missive upon Hogwarts parchment. Hear the scratch of the quill with every stroke, affix the Ravenclaw wax seal, and send forth your owl into the midnight Scottish sky.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Roosts & Channels */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-6 sm:p-8 rounded-2xl glass-ravenclaw border border-[#CD7F32]/35 shadow-[0_10px_35px_rgba(5,8,17,0.7)]">
              <h3 className="font-cinzel text-xl font-bold text-[#FFF] mb-2 flex items-center gap-2">
                <span>🦉</span> The Hogwarts Owlery Perches
              </h3>
              <p className="text-xs sm:text-sm font-sans text-[#8D99AE] leading-relaxed mb-6">
                Direct conduits across the digital ethereal realm. Choose an owl perch or send electronic Floo packets:
              </p>

              {/* Direct Link 1: GitHub */}
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-3.5 rounded-xl bg-[#070B16]/70 border border-[#CD7F32]/25 hover:border-[#48CAE4] transition-all mb-3 hover:translate-x-1"
              >
                <div className="w-10 h-10 rounded-lg bg-[#1C2541] border border-[#CD7F32]/40 flex items-center justify-center text-[#E6C280] group-hover:text-[#48CAE4] transition-colors">
                  <GithubIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-cinzel text-xs font-bold text-[#FFF] group-hover:text-[#48CAE4] transition-colors">
                    GitHub Grimoire
                  </span>
                  <span className="text-[11px] font-mono text-[#8D99AE]">
                    Open-Source Repositories & Spellcraft
                  </span>
                </div>
              </a>

              {/* Direct Link 2: LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-3.5 rounded-xl bg-[#070B16]/70 border border-[#CD7F32]/25 hover:border-[#E6C280] transition-all mb-3 hover:translate-x-1"
              >
                <div className="w-10 h-10 rounded-lg bg-[#1C2541] border border-[#CD7F32]/40 flex items-center justify-center text-[#E6C280] group-hover:text-[#F7E4B6] transition-colors">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-cinzel text-xs font-bold text-[#FFF] group-hover:text-[#F7E4B6] transition-colors">
                    LinkedIn Network
                  </span>
                  <span className="text-[11px] font-mono text-[#8D99AE]">
                    Academic Journey & Leadership
                  </span>
                </div>
              </a>

              {/* Direct Link 3: Email */}
              <a
                href="mailto:rujula.gupta@example.com"
                className="group flex items-center gap-4 p-3.5 rounded-xl bg-[#070B16]/70 border border-[#CD7F32]/25 hover:border-[#CD7F32] transition-all hover:translate-x-1"
              >
                <div className="w-10 h-10 rounded-lg bg-[#1C2541] border border-[#CD7F32]/40 flex items-center justify-center text-[#E6C280] group-hover:text-[#CD7F32] transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-cinzel text-xs font-bold text-[#FFF] group-hover:text-[#F7E4B6] transition-colors">
                    Direct Floo Mail
                  </span>
                  <span className="text-[11px] font-mono text-[#8D99AE]">
                    rujula.gupta@example.com
                  </span>
                </div>
              </a>
            </div>

            {/* Common Room Sanctuary Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0F1934]/90 to-[#070B16] border border-[#CD7F32]/30 text-center">
              <RavenclawCrest className="w-12 h-14 mx-auto mb-2" />
              <h4 className="font-cinzel text-sm font-bold text-[#F7E4B6] tracking-wider">
                Ravenclaw Astronomy Turret
              </h4>
              <p className="font-cormorant italic text-xs text-[#E0E6ED]/80 mt-1">
                "Perched atop the highest tower of Hogwarts Castle, welcoming seekers of knowledge, builders of systems, and friends of wisdom."
              </p>
            </div>

          </div>

          {/* Right Column: Hogwarts Acceptance Letter & Envelope */}
          <div className="lg:col-span-7">
            <div className="parchment-card rounded-2xl p-6 sm:p-10 border-2 border-[#CD7F32] relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
              
              {/* Envelope Flap Header Visual */}
              <div className="pb-6 mb-6 border-b-2 border-dashed border-[#8C5424]/40">
                <div className="flex items-center justify-between gap-4 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🦉</span>
                    <span className="text-[10px] font-cinzel font-bold tracking-[0.2em] text-[#8C5424] uppercase">
                      HOGWARTS OWL POST DISPATCH
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-[#065F46] bg-[#10B981]/15 px-2 py-0.5 rounded border border-[#10B981]/30 font-semibold">
                    OFFICIAL CORRESPONDENCE
                  </span>
                </div>

                {/* Iconic Hogwarts Emerald-Green Inscribed Recipient Address */}
                <div className="p-3.5 rounded-lg bg-[#FAF6EC] border border-[#8C5424]/30 font-serif leading-snug">
                  <span className="text-[11px] font-cinzel uppercase text-[#8C5424] tracking-wider block font-bold mb-1">
                    Delivered via Great Horned Owl to:
                  </span>
                  <p className="text-sm font-bold text-[#065F46] font-cormorant italic tracking-wide">
                    Ms. R. Gupta<br />
                    The Astronomy Tower Turret<br />
                    Ravenclaw Common Room<br />
                    Hogwarts Castle, Scottish Highlands
                  </p>
                </div>
              </div>

              {!isDispatched ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  
                  {/* Sender Name */}
                  <div>
                    <label className="block text-xs font-cinzel font-bold text-[#3E3832] mb-1 uppercase tracking-wider">
                      From (Sender's Name / School / Realm):
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Professor McGonagall / Recruiter / Fellow Builder"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#FAF6EC] border border-[#B38043]/50 text-[#065F46] font-cormorant font-bold text-base placeholder-[#8C5424]/40 focus:outline-none focus:border-[#8C5424] focus:ring-1 focus:ring-[#8C5424]"
                    />
                  </div>

                  {/* Sender Email */}
                  <div>
                    <label className="block text-xs font-cinzel font-bold text-[#3E3832] mb-1 uppercase tracking-wider">
                      Your Owl's Return Address (Email):
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. your.owl@realm.edu"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#FAF6EC] border border-[#B38043]/50 text-[#065F46] font-cormorant font-bold text-base placeholder-[#8C5424]/40 focus:outline-none focus:border-[#8C5424] focus:ring-1 focus:ring-[#8C5424]"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="block text-xs font-cinzel font-bold text-[#3E3832] uppercase tracking-wider">
                        The Inscribed Missive (Scroll):
                      </label>
                      <span className="text-[10px] font-cormorant italic text-[#8C5424]">
                        * Listen to the quill scratch as you type
                      </span>
                    </div>
                    <textarea
                      required
                      rows={4}
                      placeholder="Inscribe your thoughts, invitations, hackathon quests, or philosophical greetings..."
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#FAF6EC] border border-[#B38043]/50 text-[#1A1713] font-cormorant text-base placeholder-[#8C5424]/40 focus:outline-none focus:border-[#8C5424] focus:ring-1 focus:ring-[#8C5424] resize-none leading-relaxed"
                    />
                  </div>

                  {/* 3D Wax Seal Dispatch Button */}
                  <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="text-[11px] font-cormorant italic text-[#593E1D]">
                      * Sealed with crimson wax and borne on midnight feathers.
                    </span>

                    <button
                      type="submit"
                      className="group relative px-6 py-3 rounded-full bg-gradient-to-r from-[#8C5424] via-[#CD7F32] to-[#8C5424] text-[#FFF] font-cinzel font-bold text-xs uppercase tracking-wider border-2 border-[#593E1D] shadow-[0_6px_20px_rgba(140,84,36,0.5)] transition-all flex items-center justify-center gap-2 hover:scale-105 active:scale-95"
                    >
                      {/* 3D Wax Stamp Circle */}
                      <span className="w-5 h-5 rounded-full bg-[#593E1D] text-[#E6C280] flex items-center justify-center text-[10px] border border-[#CD7F32]">
                        🦅
                      </span>
                      <span>Affix Wax Seal & Dispatch Owl</span>
                    </button>
                  </div>
                </form>
              ) : (
                /* Dispatched Success Parchment */
                <div className="py-8 text-center space-y-4 animate-fadeIn">
                  <div className="w-16 h-16 mx-auto rounded-full bg-[#10B981]/20 border-2 border-[#10B981] flex items-center justify-center text-[#065F46] text-2xl">
                    🦉
                  </div>

                  <span className="text-xs font-cinzel uppercase tracking-[0.2em] text-[#8C5424] font-bold block">
                    AVIAN DISPATCH IN FLIGHT
                  </span>

                  <h3 className="font-cinzel text-2xl font-bold text-[#1A1713]">
                    The Owl Has Ascended!
                  </h3>

                  <p className="font-cormorant italic text-base text-[#3E3832] max-w-md mx-auto leading-relaxed">
                    "Your scroll has been sealed with Ravenclaw wax and carried on swift wings over the Scottish moors. Rujula shall unroll your missive at the Astronomy Tower post-haste."
                  </p>

                  <div className="pt-4">
                    <button
                      onClick={resetForm}
                      className="px-5 py-2 rounded-lg bg-[#FAF6EC] border border-[#8C5424] text-[#593E1D] font-cinzel text-xs font-semibold hover:bg-[#8C5424] hover:text-[#FFF] transition-all"
                    >
                      Inscribe Another Scroll
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>

      {/* House of Ravenclaw Footer */}
      <footer className="mt-24 pt-12 border-t border-[#CD7F32]/25 text-center">
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center">
          <RavenclawCrest className="w-10 h-12 mb-3" />
          
          <p className="font-cinzel text-sm sm:text-base font-bold text-[#F7E4B6] mb-1">
            House of Ravenclaw • Hogwarts School of Witchcraft & Wizardry
          </p>

          <p className="font-cormorant italic text-sm text-[#E6C280]/90 mb-4">
            "Wit beyond measure is man's greatest treasure."
          </p>

          <p className="text-xs font-sans text-[#8D99AE]">
            Crafted with intellect, curiosity, and code by <strong className="text-[#E0E6ED]">Rujula Gupta</strong>.
          </p>
          <p className="text-[11px] font-mono text-[#8D99AE]/70 mt-1">
            © {new Date().getFullYear()} Rujula Gupta. Built for high performance and deep wizarding lore.
          </p>
        </div>
      </footer>

    </section>
  );
}
