'use client';

import { useEffect, useRef, useState } from 'react';
import { products } from '../_lib/products';

function AnimatedCounter({ target, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [started, target, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function IntroSection() {
  const stats = [
    { value: 15, suffix: '+', label: 'Años de experiencia' },
    { value: products.length, label: 'Productos en catálogo' },
    { value: 500, suffix: '+', label: 'Clientes satisfechos' },
  ];

  return (
    <section className="py-20 pb-[108px] max-md:pt-12 relative overflow-hidden" aria-label="Introducción">
      {/* Decoration circles */}
      <div className="decoration-circle w-[400px] h-[400px] -top-[200px] -right-[100px]" />
      <div className="decoration-circle w-[300px] h-[300px] bottom-[10%] -left-[150px]" />

      <div className="w-[min(1120px,calc(100%-48px))] max-md:w-[min(1120px,calc(100%-32px))] mx-auto">
        {/* Main intro */}
        <div className="grid grid-cols-[0.8fr_1.6fr] gap-14 items-start max-[980px]:grid-cols-1">
          <div data-animate="fade-left">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-[40px] h-[2px] bg-green rounded-full" />
              <p className="m-0 text-green text-[0.78rem] font-bold uppercase tracking-wider">
                Nuestra esencia
              </p>
            </div>
          </div>
          <div data-animate="fade-right">
            <h2 className="m-0 text-text text-[2.7rem] leading-[1.14] font-bold max-[980px]:text-[2.15rem] max-[420px]:text-[1.82rem]">
              Producción cuidada, presentación impecable y consistencia para cocinas que no negocian calidad.
            </h2>
            <p className="max-w-[620px] mt-5 text-muted text-[1.02rem] leading-relaxed">
              Trabajamos con enfoque directo en frescura, selección y confianza comercial para clientes que requieren abastecimiento premium.
            </p>
          </div>
        </div>

        {/* Stats counter */}
        <div className="mt-16 grid grid-cols-3 max-md:grid-cols-1 gap-8 max-md:gap-6" data-animate="fade-up">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="relative text-center p-8 rounded-2xl border border-green/10 bg-gradient-to-br from-green/[0.03] to-transparent transition-all duration-300 hover:border-green/25 hover:shadow-lg group"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[2px] bg-gradient-to-r from-transparent via-green/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <p className="text-[3rem] md:text-[3.5rem] font-bold text-green leading-none mb-2">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} duration={1800 + i * 300} />
              </p>
              <p className="text-muted text-[0.92rem] font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
