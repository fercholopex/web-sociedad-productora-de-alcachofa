'use client';
import { useEffect } from 'react';

export default function ScrollAnimations() {
  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const elements = document.querySelectorAll('[data-animate]');
    let observer;

    const revealAll = () => {
      observer?.disconnect();
      elements.forEach((element) => element.classList.add('is-visible'));
    };

    if (!('IntersectionObserver' in window) || motionPreference.matches) {
      revealAll();
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
      );

      elements.forEach((element) => {
        observer.observe(element);
      });
    }

    const handleMotionChange = () => {
      if (motionPreference.matches) revealAll();
    };
    motionPreference.addEventListener('change', handleMotionChange);

    return () => {
      observer?.disconnect();
      motionPreference.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return null;
}
