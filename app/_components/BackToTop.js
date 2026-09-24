'use client';
import { useState, useEffect } from 'react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 520);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <button
      className={`fixed right-6 bottom-[94px] max-md:right-4 max-md:bottom-[78px] max-md:w-[42px] max-md:h-[42px] z-90 grid place-items-center w-12 h-12 rounded-full bg-green-dark text-white shadow-[0_18px_36px_rgba(13,54,18,0.22)] transition-all duration-250 hover:-translate-y-1 hover:scale-[1.03] ${
        visible ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}
      onClick={scrollTop}
      type="button"
      aria-label="Volver arriba"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="w-6 h-6 stroke-current stroke-[2.2] fill-none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </button>
  );
}
