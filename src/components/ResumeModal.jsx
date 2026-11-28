import React from 'react';
import { X, Printer, Download, Sparkles, Feather, Award, BookOpen, Code2, Shield, CheckCircle2 } from 'lucide-react';
import RavenclawCrest from './RavenclawCrest';
import { playWaxSealSound } from './AmbientSoundController';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    playWaxSealSound();
    window.print();
  };

  const owlGrades = [
    { subject: 'Python Systems & Spellcraft', grade: 'Outstanding (O)', desc: 'Advanced algorithmic fluency, modular architecture, and rapid prototyping.' },
    { subject: 'Arithmancy & Optimization Algorithms', grade: 'Outstanding (O)', desc: 'Multi-parameter market modeling and transit cost logistics algorithms.' },
    { subject: 'Applied Machine Learning & Neural Mind', grade: 'Outstanding (O)', desc: 'Dynamic behavioral distress detection and predictive early warning modeling.' },
    { subject: 'Tournament Leadership & Sprint Architecture', grade: 'Outstanding (O)', desc: 'Commanding 36-hour hackathon delegations (Smart India Hackathon Team Leader).' },
    { subject: 'Global Open-Source Commons', grade: 'Exceeds Expectations (E)', desc: 'Merged Pull Requests and collaborative engineering in production repositories.' },
    { subject: 'C Language & Elemental Low-Level Memory', grade: 'Exceeds Expectations (E)', desc: 'Pointers, memory management, and deterministic computational roots.' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-[#050811]/90 backdrop-blur-md animate-fadeIn">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto parchment-card rounded-2xl p-6 sm:p-10 border-2 border-[#CD7F32] shadow-[0_25px_70px_rgba(0,0,0,0.95)] my-auto text-[#1A1713]">
        
        {/* Top Control Bar */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#8C5424]/30">
          <div className="flex items-center gap-2">
            <span className="text-xl">📜</span>
            <span className="font-cinzel text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#8C5424]">
              Hogwarts Academic Examination Dossier • O.W.L. & N.E.W.T. Transcript
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E3D4B4] hover:bg-[#8C5424] hover:text-[#FFF] text-[#593E1D] font-cinzel text-xs font-semibold border border-[#8C5424]/40 transition-colors"
              title="Print or Save as Official PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Inscribe to PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-[#E3D4B4] hover:bg-[#8C5424] hover:text-[#FFF] text-[#593E1D] border border-[#8C5424]/40 transition-colors"
              aria-label="Close Parchment"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Hogwarts Official Seal & Crest Header */}
        <div className="space-y-6">
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-[#8C5424]/30 text-center sm:text-left">
            <div className="flex items-center gap-4">
              <RavenclawCrest className="w-14 h-16 shrink-0" />
              <div>
                <span className="text-[10px] font-cinzel uppercase tracking-[0.25em] text-[#8C5424] font-bold block">
                  Hogwarts School of Witchcraft & Wizardry • House of Ravenclaw
                </span>
                <h2 className="font-cinzel text-2xl sm:text-3xl font-extrabold text-[#1A1713] tracking-wide">
                  RUJULA GUPTA
                </h2>
                <p className="font-sans text-xs sm:text-sm font-semibold text-[#8C5424] mt-0.5">
                  1st Year B.Tech Scholar in Computer Science & AI/ML | Builder & Open-Source Explorer
                </p>
                <p className="font-cormorant italic text-xs text-[#593E1D] mt-1">
                  "Wit beyond measure is man's greatest treasure — blending analytical logic with human-centered AI."
                </p>
              </div>
            </div>

            <div className="shrink-0 text-center sm:text-right font-mono text-[11px] text-[#3E3832] space-y-0.5 bg-[#FAF6EC] p-3 rounded-xl border border-[#8C5424]/30">
              <p className="font-bold text-[#065F46]">Status: Active Scholar</p>
              <p>House: Ravenclaw</p>
              <p>Specialization: CSE-AIML</p>
              <p>Email: rujula.gupta@example.com</p>
            </div>
          </div>

          {/* O.W.L. & N.E.W.T. Examination Grades Table */}
          <section>
            <h3 className="font-cinzel text-sm sm:text-base font-bold text-[#8C5424] uppercase tracking-wider mb-2 flex items-center gap-2 border-b border-[#8C5424]/20 pb-1">
              <Award className="w-4 h-4 text-[#8C5424]" />
              <span>Official O.W.L. / N.E.W.T. Examination Marks</span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans border-collapse">
                <thead>
                  <tr className="border-b border-[#8C5424]/30 bg-[#FAF6EC] text-[#8C5424] font-cinzel font-bold text-[11px]">
                    <th className="py-2 px-3">Subject / Discipline</th>
                    <th className="py-2 px-3">Examination Grade</th>
                    <th className="py-2 px-3">Mastery Assessment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#8C5424]/20">
                  {owlGrades.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#FAF6EC]/60 transition-colors">
                      <td className="py-2 px-3 font-semibold text-[#1A1713]">{row.subject}</td>
                      <td className="py-2 px-3 font-mono font-bold text-[#065F46] whitespace-nowrap">
                        {row.grade}
                      </td>
                      <td className="py-2 px-3 text-[#593E1D] font-cormorant italic text-xs">{row.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Academic Education */}
          <section>
            <h3 className="font-cinzel text-sm sm:text-base font-bold text-[#8C5424] uppercase tracking-wider mb-2 flex items-center gap-2 border-b border-[#8C5424]/20 pb-1">
              <BookOpen className="w-4 h-4 text-[#8C5424]" />
              <span>Academic Education</span>
            </h3>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs sm:text-sm">
              <div>
                <strong className="text-[#1A1713] block">Bachelor of Technology (B.Tech) in Computer Science & Engineering</strong>
                <span className="text-[#593E1D] font-medium">Specialization: Artificial Intelligence & Machine Learning (CSE-AIML)</span>
              </div>
              <span className="font-mono text-xs text-[#8C5424] mt-1 sm:mt-0 font-semibold">1st Year Scholar (Class of 2029)</span>
            </div>
            <p className="text-xs font-sans text-[#3E3832] mt-2 leading-relaxed">
              Rigorous grounding in Python, C, Data Structures & Algorithms, discrete computational logic, and predictive Machine Learning architectures.
            </p>
          </section>

          {/* National Honors & Tournaments */}
          <section>
            <h3 className="font-cinzel text-sm sm:text-base font-bold text-[#8C5424] uppercase tracking-wider mb-2 flex items-center gap-2 border-b border-[#8C5424]/20 pb-1">
              <Award className="w-4 h-4 text-[#8C5424]" />
              <span>National Honors & Tournaments</span>
            </h3>

            <div className="space-y-3 text-xs font-sans">
              <div className="p-3 rounded-lg bg-[#FAF6EC] border border-[#8C5424]/30">
                <div className="flex justify-between items-center mb-1">
                  <strong className="text-[#1A1713] text-sm">Smart India Hackathon (SIH) — Team Leader & Lead Architect</strong>
                  <span className="text-[#065F46] font-mono font-bold">National Level</span>
                </div>
                <p className="text-[#3E3832] leading-relaxed">
                  Led a multidisciplinary engineering team across 36-hour sprint cycles to architect an AI-powered dynamic mental health monitoring framework for trauma victims. Directed model design, resolved blockers, and presented the technical defense to evaluators.
                </p>
              </div>

              <div className="p-3 rounded-lg bg-[#FAF6EC] border border-[#8C5424]/30">
                <div className="flex justify-between items-center mb-1">
                  <strong className="text-[#1A1713] text-sm">Hacktoberfest — Global Open-Source Contributor</strong>
                  <span className="text-[#065F46] font-mono font-bold">Global Commons</span>
                </div>
                <p className="text-[#3E3832] leading-relaxed">
                  Contributed to the MANDI-MITRA agricultural optimization repository, engineering algorithmic comparison models that factor in transit expenses over surface prices to maximize net farmer earnings.
                </p>
              </div>
            </div>
          </section>

          {/* Technical Skills Matrix */}
          <section>
            <h3 className="font-cinzel text-sm sm:text-base font-bold text-[#8C5424] uppercase tracking-wider mb-2 flex items-center gap-2 border-b border-[#8C5424]/20 pb-1">
              <Code2 className="w-4 h-4 text-[#8C5424]" />
              <span>Technical Skills Grimoire</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans">
              <div className="p-2.5 rounded bg-[#FAF6EC] border border-[#8C5424]/30">
                <strong className="text-[#8C5424] block font-cinzel mb-0.5">Languages & Foundations:</strong>
                <span className="text-[#3E3832]">Python (Primary Spellcraft), C (Pointers & Memory), Data Structures, Algorithms</span>
              </div>
              <div className="p-2.5 rounded bg-[#FAF6EC] border border-[#8C5424]/30">
                <strong className="text-[#8C5424] block font-cinzel mb-0.5">AI & Machine Learning:</strong>
                <span className="text-[#3E3832]">Predictive Modeling, Pattern Recognition, Behavioral Analytics, System Architecture</span>
              </div>
              <div className="p-2.5 rounded bg-[#FAF6EC] border border-[#8C5424]/30">
                <strong className="text-[#8C5424] block font-cinzel mb-0.5">Optimization & Math:</strong>
                <span className="text-[#3E3832]">Arithmancy, Economic Distance Modeling, Discrete Mathematics</span>
              </div>
              <div className="p-2.5 rounded bg-[#FAF6EC] border border-[#8C5424]/30">
                <strong className="text-[#8C5424] block font-cinzel mb-0.5">Tools & Systems:</strong>
                <span className="text-[#3E3832]">Git, GitHub, Linux, Agile Modular Sprints, Responsive Thematic UI</span>
              </div>
            </div>
          </section>

        </div>

        {/* Official Ministry & Ravenclaw Wax Seal Footer */}
        <div className="mt-8 pt-4 border-t border-[#8C5424]/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#8C5424] text-[#F7E4B6] flex items-center justify-center font-cinzel font-bold text-xs shadow-md border-2 border-[#CD7F32]">
              RG
            </div>
            <div>
              <span className="block text-[11px] font-cinzel font-bold text-[#1A1713]">
                Witnessed & Certified by House of Ravenclaw
              </span>
              <span className="text-[10px] font-cormorant italic text-[#593E1D]">
                "Wit beyond measure is man's greatest treasure."
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#8C5424] hover:bg-[#593E1D] text-[#FFF] font-cinzel text-xs font-bold transition-colors"
          >
            Roll & Close Parchment
          </button>
        </div>

      </div>
    </div>
  );
}
