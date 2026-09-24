'use client';

import { useEffect, useRef } from 'react';

export default function Hero() {
  const mediaRef = useRef(null);
  const particlesRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const handleScroll = () => {
      if (mediaRef.current) {
        const offset = Math.min(window.scrollY * 0.2, 150);
        mediaRef.current.style.setProperty('--hero-offset', `${offset}px`);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Create floating particles
  useEffect(() => {
    if (!particlesRef.current) return;
    const container = particlesRef.current;
    const count = 15;
    
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      const size = Math.random() * 6 + 2;
      particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: rgba(255,255,255,${Math.random() * 0.3 + 0.05});
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        bottom: -10px;
        animation: particleFloat ${Math.random() * 8 + 8}s linear ${Math.random() * 5}s infinite;
        pointer-events: none;
      `;
      container.appendChild(particle);
    }

    return () => {
      container.innerHTML = '';
    };
  }, []);

  return (
    <section
      id="inicio"
      className="relative min-h-screen grid place-items-center overflow-hidden isolate text-white"
    >
      {/* Background Image with Parallax */}
      <div
        ref={mediaRef}
        className="absolute inset-0 z-[-3] origin-center"
        style={{
          background: `url('/hero-artichoke-field.jpg') center/cover no-repeat`,
          transform: 'translate3d(0, var(--hero-offset, 0px), 0) scale(1.08)',
          willChange: 'transform'
        }}
      />

      {/* Gradient overlays */}
      <div
        className="absolute inset-0 z-[-2]"
        style={{
          background: `
            radial-gradient(ellipse at 30% 20%, rgba(46,125,50,0.2), transparent 60%),
            radial-gradient(ellipse at 70% 80%, rgba(27,94,32,0.15), transparent 50%),
            radial-gradient(circle at center, rgba(0,0,0,0.15), rgba(0,0,0,0.35) 40%, rgba(0,0,0,0.65) 100%),
            linear-gradient(180deg, rgba(0,0,0,0.25), rgba(0,0,0,0.5))
          `
        }}
      />

      {/* Animated gradient border at bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[200px] z-[-1]"
        style={{
          background: 'linear-gradient(to top, rgba(255,255,255,1), transparent)'
        }}
      />

      {/* Floating particles */}
      <div ref={particlesRef} className="absolute inset-0 z-[-1] overflow-hidden" />

      {/* Hero Content */}
      <div className="w-full px-4 text-center max-w-[920px] mt-[46px] md:mt-0">
        {/* Badge */}
        <div className="w-fit mx-auto mb-[26px] py-[10px] px-[18px] inline-flex items-center gap-[10px] border border-white/25 rounded-full bg-white/10 shadow-2xl backdrop-blur-xl text-[0.76rem] font-semibold uppercase tracking-[0.15em] hero-badge">
          <div className="w-6 h-6 grid place-items-center rounded-full bg-white/20">
            <img src="/logo.svg" alt="" className="w-4 h-4 brightness-0 invert" />
          </div>
          <span>Cultivo Premium</span>
        </div>
        
        {/* Main Title */}
        <h1 className="text-[2.8rem] sm:text-[3.5rem] md:text-[5rem] lg:text-[6.2rem] leading-[1.02] md:leading-[0.95] font-bold tracking-tight text-white hero-title"
            style={{ textShadow: '0 4px 30px rgba(0,0,0,0.3)' }}>
          Siempre<br />Alcachofa
        </h1>
        
        {/* Subtitle */}
        <p className="text-[1.1rem] md:text-[1.4rem] font-medium mt-5 md:mt-7 text-white/95 hero-subtitle">
          Productores de Alcachofa
        </p>
        
        {/* Tagline */}
        <p className="max-w-[620px] mx-auto text-[0.98rem] md:text-[1.08rem] text-white/75 mt-3 mb-[38px] hero-tagline">
          El corazón de la Tierra
        </p>
        
        {/* CTA Button */}
        <div className="hero-cta">
          <a
            href="#formulario"
            className="group inline-flex items-center justify-center min-h-[58px] px-10 rounded-full bg-transparent text-white font-bold text-[1.05rem] border-2 border-white/60 backdrop-blur-sm transition-all duration-400 hover:bg-green hover:border-green hover:shadow-[0_16px_40px_rgba(46,125,50,0.45)] hover:-translate-y-1.5 active:scale-95 relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              Solicitar información
              <svg viewBox="0 0 24 24" className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-[30px] left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 hero-tagline">
        <span className="text-white/40 text-[0.72rem] tracking-[0.2em] uppercase">Descubre</span>
        <div className="w-[1px] h-[40px] bg-gradient-to-b from-white/40 to-transparent relative overflow-hidden">
          <div className="absolute w-full h-[15px] bg-white/70 animate-float" />
        </div>
      </div>
    </section>
  );
}
