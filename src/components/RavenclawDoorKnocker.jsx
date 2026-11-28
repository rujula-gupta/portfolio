import React, { useState } from 'react';
import { Sparkles, CheckCircle2, HelpCircle, X, KeyRound, Shield } from 'lucide-react';
import confetti from 'canvas-confetti';
import { playSpellChime, playWaxSealSound } from './AmbientSoundController';

export default function RavenclawDoorKnocker({ onUnlock }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [currentRiddleIndex, setCurrentRiddleIndex] = useState(0);

  const riddles = [
    {
      question: "Which came first, the phoenix or the flame?",
      options: [
        { text: "The Phoenix", correct: false, comment: "Linear thought limits your vision, seeker." },
        { text: "A circle has no beginning.", correct: true, comment: "Well reasoned! The cycle of fire and feather is boundless." },
        { text: "The Flame", correct: false, comment: "Without the spark of rebirth, what feeds the flame?" },
        { text: "Neither, both were born of ancient magic.", correct: false, comment: "Poetic, but imprecise." }
      ]
    },
    {
      question: "Where do vanished objects go?",
      options: [
        { text: "Into the void of oblivion", correct: false, comment: "Matter and memory do not simply disappear." },
        { text: "To the Room of Requirement", correct: false, comment: "A clever secret, but not universal arithmancy." },
        { text: "Into non-being, which is to say, everything.", correct: true, comment: "Precisely spoken! You possess the wisdom of Rowena herself." },
        { text: "Under the stairs at Privet Drive", correct: false, comment: "A muggle misunderstanding!" }
      ]
    },
    {
      question: "What is humanity's greatest treasure?",
      options: [
        { text: "Gold and Gringotts galleons", correct: false, comment: "Coin turns to dust; true treasure endures." },
        { text: "Wit beyond measure.", correct: true, comment: "The eternal motto of House Ravenclaw! Welcome, scholar." },
        { text: "The Elder Wand and Deathly Hallows", correct: false, comment: "Power without wisdom breeds downfall." },
        { text: "Immortality through philosopher's stones", correct: false, comment: "An endless life without knowledge is an empty cage." }
      ]
    }
  ];

  const handleKnock = () => {
    playWaxSealSound();
    setIsOpen(true);
  };

  const handleSelectOption = (opt) => {
    if (isAnswered) return;
    setSelectedAnswer(opt);
    setIsAnswered(true);

    if (opt.correct) {
      setIsCorrect(true);
      playSpellChime(780);
      confetti({
        particleCount: 50,
        spread: 70,
        colors: ['#CD7F32', '#E6C280', '#48CAE4', '#F7E4B6'],
        origin: { y: 0.5 }
      });
      if (onUnlock) onUnlock();
    } else {
      setIsCorrect(false);
      playSpellChime(240);
    }
  };

  const handleNextRiddle = () => {
    setSelectedAnswer(null);
    setIsAnswered(false);
    setIsCorrect(false);
    setCurrentRiddleIndex((prev) => (prev + 1) % riddles.length);
  };

  const riddle = riddles[currentRiddleIndex];

  return (
    <>
      {/* Eagle Knocker Banner Pill in Hero */}
      <div className="flex justify-center my-4">
        <button
          onClick={handleKnock}
          className="group relative flex items-center gap-2.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#1C2541]/90 via-[#0F1934] to-[#1C2541]/90 border border-[#CD7F32] hover:border-[#E6C280] shadow-[0_0_20px_rgba(205,127,50,0.3)] hover:shadow-[0_0_30px_rgba(72,202,228,0.4)] transition-all duration-300 hover:scale-105"
        >
          {/* Bronze Eagle Knocker Head Icon */}
          <div className="w-6 h-6 rounded-full bg-[#CD7F32] p-1 flex items-center justify-center text-[#070B16] font-bold shadow-sm group-hover:bg-[#E6C280]">
            🦅
          </div>
          <div className="text-left">
            <span className="block text-[10px] font-cinzel tracking-widest text-[#CD7F32] uppercase font-bold group-hover:text-[#E6C280]">
              The Eagle Door Knocker
            </span>
            <span className="text-xs font-cinzel text-[#F7E4B6] font-semibold">
              Knock & Answer the Riddle of the Common Room
            </span>
          </div>
          <Sparkles className="w-4 h-4 text-[#48CAE4] animate-pulse ml-1" />
        </button>
      </div>

      {/* Door Knocker Interactive Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050811]/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg parchment-card rounded-2xl p-6 sm:p-8 border-2 border-[#CD7F32] shadow-[0_20px_60px_rgba(0,0,0,0.9)] text-[#1A1713]">
            
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-[#E3D4B4] hover:bg-[#8C5424] hover:text-[#FFF] text-[#593E1D] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Bronze Eagle Knocker Head Visual */}
            <div className="text-center mb-6">
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-b from-[#F7E4B6] via-[#CD7F32] to-[#8C5424] p-1 shadow-[0_0_25px_rgba(205,127,50,0.5)] flex items-center justify-center mb-3">
                <div className="w-full h-full rounded-full bg-[#1C2541] border border-[#E6C280] flex items-center justify-center text-3xl">
                  🦅
                </div>
              </div>

              <span className="text-[10px] font-cinzel font-bold uppercase tracking-[0.25em] text-[#8C5424] block mb-1">
                The Enchanted Knocker Speaks
              </span>
              <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-[#1A1713]">
                "Wit Beyond Measure is Man's Greatest Treasure"
              </h3>
              <p className="font-cormorant italic text-sm text-[#593E1D] mt-1">
                The Ravenclaw door knocker does not ask for passwords, but for intellect.
              </p>
            </div>

            {/* Riddle Question */}
            <div className="p-4 rounded-xl bg-[#FAF6EC] border border-[#8C5424]/40 mb-6 text-center">
              <span className="text-[11px] font-cinzel uppercase tracking-wider text-[#8C5424] block mb-1 font-bold">
                Riddle #{currentRiddleIndex + 1}
              </span>
              <p className="font-cinzel text-base sm:text-lg font-bold text-[#1A1713]">
                "{riddle.question}"
              </p>
            </div>

            {/* Options */}
            <div className="space-y-2.5 mb-6">
              {riddle.options.map((opt, idx) => {
                const isSelected = selectedAnswer === opt;
                let btnStyle = "bg-[#FAF6EC] border-[#8C5424]/30 text-[#1A1713] hover:border-[#8C5424] hover:bg-[#EDE2C7]";
                
                if (isAnswered) {
                  if (opt.correct) {
                    btnStyle = "bg-[#10B981]/20 border-[#10B981] text-[#065F46] font-bold";
                  } else if (isSelected && !opt.correct) {
                    btnStyle = "bg-[#EF4444]/20 border-[#EF4444] text-[#991B1B]";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswered}
                    onClick={() => handleSelectOption(opt)}
                    className={`w-full text-left p-3 rounded-lg border font-sans text-xs sm:text-sm transition-all flex items-center justify-between ${btnStyle}`}
                  >
                    <span>{opt.text}</span>
                    {isAnswered && opt.correct && <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Feedback & Result Message */}
            {isAnswered && (
              <div className="p-4 rounded-xl bg-[#FAF6EC] border border-[#8C5424]/30 mb-4 animate-fadeIn text-center">
                <p className="font-cormorant italic text-sm text-[#1A1713] font-semibold mb-2">
                  "{selectedAnswer.comment}"
                </p>

                {isCorrect ? (
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-xs font-cinzel text-[#065F46] font-bold uppercase tracking-wider">
                      ✨ The Ravenclaw Common Room Door Unlocks! ✨
                    </span>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="px-5 py-2 rounded-lg bg-[#8C5424] text-[#FFF] font-cinzel text-xs font-bold hover:bg-[#593E1D] transition-colors"
                    >
                      Step Through the Portal
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={handleNextRiddle}
                    className="px-4 py-1.5 rounded-lg bg-[#E3D4B4] text-[#593E1D] font-cinzel text-xs font-bold hover:bg-[#8C5424] hover:text-[#FFF] transition-colors"
                  >
                    Try Another Riddle
                  </button>
                )}
              </div>
            )}

            {/* Direct Bypass */}
            {!isAnswered && (
              <div className="text-center pt-2 border-t border-[#8C5424]/20">
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-[11px] font-cinzel text-[#8C5424] hover:underline"
                >
                  I am already an honored guest of Ravenclaw (Enter Directly)
                </button>
              </div>
            )}

          </div>
        </div>
      )}
    </>
  );
}
