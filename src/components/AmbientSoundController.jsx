import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Sparkles, Flame } from 'lucide-react';

// Shared Web Audio FX helpers
let sharedAudioCtx = null;

export const getAudioContext = () => {
  if (!sharedAudioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      sharedAudioCtx = new AudioContext();
    }
  }
  if (sharedAudioCtx && sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
};

// Play realistic parchment quill scratching sound on keystroke
export const playQuillSound = () => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const bufferSize = ctx.sampleRate * 0.04; // 40ms burst
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    // Bandpass filter to mimic scratchy nib resonance
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2800 + Math.random() * 800, now);
    filter.Q.setValueAtTime(3.5, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(now);
  } catch (_) {}
};

// Play satisfying wax stamp seal crack / thud
export const playWaxSealSound = () => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Deep low thump
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(120, now);
    osc.frequency.exponentialRampToValueAtTime(30, now + 0.25);

    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  } catch (_) {}
};

// Play magical celestial spell chime
export const playSpellChime = (freq = 523.25) => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.15, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 1.3);
  } catch (_) {}
};

export default function AmbientSoundController() {
  const [isPlaying, setIsPlaying] = useState(false);
  const masterGainRef = useRef(null);
  const chimesIntervalRef = useRef(null);
  const fireSourceRef = useRef(null);

  const startAudio = () => {
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.01, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 1.2);
      masterGain.connect(ctx.destination);
      masterGainRef.current = masterGain;

      // 1. Crackling Fireplace Hearth Sound Generator
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        let pink = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        b6 = white * 0.115926;

        if (Math.random() < 0.00065) {
          pink += (Math.random() * 3 - 1.5);
        }
        data[i] = pink * 0.06;
      }

      const fireSource = ctx.createBufferSource();
      fireSource.buffer = buffer;
      fireSource.loop = true;

      const fireFilter = ctx.createBiquadFilter();
      fireFilter.type = 'lowpass';
      fireFilter.frequency.setValueAtTime(380, ctx.currentTime);

      const fireGain = ctx.createGain();
      fireGain.gain.setValueAtTime(0.45, ctx.currentTime);

      fireSource.connect(fireFilter);
      fireFilter.connect(fireGain);
      fireGain.connect(masterGain);
      fireSource.start();
      fireSourceRef.current = fireSource;

      // 2. Celestial Pentatonic Wind Chimes
      const chimeFreqs = [293.66, 349.23, 392.0, 440.0, 523.25, 587.33, 659.25, 698.46];

      const playRandomChime = () => {
        if (!ctx || ctx.state === 'closed') return;
        const now = ctx.currentTime;
        const freq = chimeFreqs[Math.floor(Math.random() * chimeFreqs.length)];

        const osc = ctx.createOscillator();
        const chimeGain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        chimeGain.gain.setValueAtTime(0.0001, now);
        chimeGain.gain.linearRampToValueAtTime(0.05, now + 0.05);
        chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.8);

        osc.connect(chimeGain);
        chimeGain.connect(masterGain);

        osc.start(now);
        osc.stop(now + 4);
      };

      chimesIntervalRef.current = setInterval(() => {
        if (Math.random() < 0.75) {
          playRandomChime();
        }
      }, 2600);

      setIsPlaying(true);
    } catch (e) {
      console.error('Audio initialization error:', e);
    }
  };

  const stopAudio = () => {
    if (masterGainRef.current) {
      const ctx = getAudioContext();
      if (ctx) {
        const now = ctx.currentTime;
        masterGainRef.current.gain.setValueAtTime(masterGainRef.current.gain.value, now);
        masterGainRef.current.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
      }

      setTimeout(() => {
        if (chimesIntervalRef.current) clearInterval(chimesIntervalRef.current);
        if (fireSourceRef.current) {
          try { fireSourceRef.current.stop(); } catch (_) {}
        }
        setIsPlaying(false);
      }, 500);
    } else {
      setIsPlaying(false);
    }
  };

  const toggleSound = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  };

  useEffect(() => {
    return () => {
      if (chimesIntervalRef.current) clearInterval(chimesIntervalRef.current);
      if (fireSourceRef.current) {
        try { fireSourceRef.current.stop(); } catch (_) {}
      }
    };
  }, []);

  return (
    <button
      onClick={toggleSound}
      title={isPlaying ? 'Silence Common Room Atmosphere' : 'Enchant Atmosphere: Cozy Hearth & Celestial Chimes'}
      className={`relative group flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-cinzel transition-all duration-300 border ${
        isPlaying
          ? 'bg-[#1C2541]/90 border-[#CD7F32] text-[#F7E4B6] shadow-[0_0_15px_rgba(205,127,50,0.4)]'
          : 'bg-[#0B132B]/80 border-[#CD7F32]/30 text-[#8D99AE] hover:text-[#E0E6ED] hover:border-[#CD7F32]/60'
      }`}
    >
      {isPlaying ? (
        <>
          <div className="flex items-center gap-0.5 h-3">
            <span className="w-0.5 h-2 bg-[#E6C280] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-0.5 h-3 bg-[#48CAE4] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="w-0.5 h-1.5 bg-[#E6C280] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
          <Flame className="w-3.5 h-3.5 text-[#E6C280] animate-pulse" />
          <span className="hidden sm:inline">Hearth Ambiance</span>
        </>
      ) : (
        <>
          <VolumeX className="w-3.5 h-3.5 text-[#8D99AE]" />
          <span className="hidden sm:inline">Audio Ambiance</span>
        </>
      )}
    </button>
  );
}
