'use client';
import { useState, useEffect } from 'react';

export default function Loader() {
  const [phase, setPhase] = useState('loading'); // 'loading' | 'fadeout' | 'hidden'

  useEffect(() => {
    const fadeTimer = setTimeout(() => setPhase('fadeout'), 600);
    const hideTimer = setTimeout(() => setPhase('hidden'), 1200);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (phase === 'hidden') return null;

  return (
    <div
      className={`fixed inset-0 z-[200] grid place-items-center bg-white transition-all duration-[600ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
        phase === 'fadeout' ? 'opacity-0 scale-110' : 'opacity-100 scale-100'
      }`}
      aria-label="Cargando"
    >
      {/* Decorative rings */}
      <div className="relative">
        <div
          className="absolute inset-[-40px] rounded-full border border-green/10"
          style={{ animation: 'rotateSlow 8s linear infinite' }}
        />
        <div
          className="absolute inset-[-70px] rounded-full border border-green/5"
          style={{ animation: 'rotateSlow 12s linear infinite reverse' }}
        />
        <div
          className="w-[88px] h-[88px] grid place-items-center rounded-full bg-green/5 backdrop-blur-lg border border-green/20"
          style={{ animation: 'loaderPulse 1.4s ease-in-out infinite' }}
        >
          <img src="/logo.svg" alt="" className="w-[46px]" />
        </div>
      </div>

      {/* Loading text */}
      <p
        className="absolute bottom-[15%] text-green/60 text-[0.82rem] font-medium tracking-[0.2em] uppercase"
        style={{ animation: 'heroSubReveal 800ms ease 200ms both' }}
      >
        Siempre Alcachofa
      </p>
    </div>
  );
}
