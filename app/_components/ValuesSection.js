'use client';

import { useState } from 'react';

export default function ValuesSection() {
  const [hoveredId, setHoveredId] = useState(null);

  const values = [
    {
      id: 'productores',
      title: 'Productores directos',
      desc: 'Relación clara desde origen, con trazabilidad y atención cercana.',
      icon: (
        <>
          <path d="M8 38h32" />
          <path d="M12 38V20l12-8 12 8v18" />
          <path d="M18 38V26h12v12" />
          <path d="M15 18V9h8" />
        </>
      ),
      gradient: 'from-emerald-500/10 to-green-600/5',
    },
    {
      id: 'calidad',
      title: 'Calidad Premium',
      desc: 'Selección visual y sensorial para estándares de cocina exigentes.',
      icon: (
        <path d="M24 6l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1 5-11Z" />
      ),
      gradient: 'from-lime-500/10 to-green-500/5',
    },
    {
      id: 'entrega',
      title: 'Entrega confiable',
      desc: 'Planeación y comunicación para mantener continuidad de suministro.',
      icon: (
        <>
          <path d="M6 31h4" />
          <path d="M38 31h4" />
          <path d="M10 31V14h18v17" />
          <path d="M28 20h7l5 6v5" />
          <path d="M17 35a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
          <path d="M34 35a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
        </>
      ),
      gradient: 'from-teal-500/10 to-green-600/5',
    },
    {
      id: 'atencion',
      title: 'Atención personalizada',
      desc: 'Servicio comercial diseñado para restaurantes, hoteles y distribuidores.',
      icon: (
        <>
          <path d="M16 22a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" />
          <path d="M6 40c1-8 5-13 10-13s9 5 10 13" />
          <path d="M31 16h11" />
          <path d="M31 24h9" />
          <path d="M31 32h11" />
        </>
      ),
      gradient: 'from-green-500/10 to-emerald-600/5',
    },
  ];

  return (
    <section
      id="elegirnos"
      className="py-20 pb-[108px] max-md:py-12 relative overflow-hidden"
      aria-label="Valores"
      style={{
        background: 'linear-gradient(180deg, rgba(245,245,245,0.5) 0%, rgba(255,255,255,1) 50%, rgba(245,245,245,0.3) 100%)'
      }}
    >
      {/* Decorative */}
      <div className="decoration-circle w-[600px] h-[600px] -top-[300px] left-1/2 -translate-x-1/2" />

      <div className="w-[min(1120px,calc(100%-48px))] max-md:w-[min(1120px,calc(100%-32px))] mx-auto">
        {/* Section header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-3" data-animate="fade-up">
            <div className="w-[40px] h-[2px] bg-green rounded-full" />
            <p className="m-0 text-green text-[0.78rem] font-bold uppercase tracking-wider">
              Confianza
            </p>
            <div className="w-[40px] h-[2px] bg-green rounded-full" />
          </div>
          <h2 className="m-0 text-text text-[2.7rem] leading-[1.14] font-bold" data-animate="fade-up">
            ¿Por qué elegirnos?
          </h2>
          <p className="max-w-[500px] mx-auto mt-4 text-muted" data-animate="fade-up">
            Compromiso real con cada entrega, cada producto y cada cliente.
          </p>
        </div>

        {/* Values grid */}
        <div className="grid grid-cols-4 gap-6 max-[980px]:grid-cols-2 max-md:grid-cols-1">
          {values.map((val, index) => (
            <div
              key={val.id}
              className={`group relative min-h-[300px] max-md:min-h-[auto] p-8 max-md:p-6 overflow-hidden rounded-2xl bg-white border border-gray-200/80 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_25px_50px_rgba(0,0,0,0.1)]`}
              onMouseEnter={() => setHoveredId(val.id)}
              onMouseLeave={() => setHoveredId(null)}
              data-animate="fade-up"
              style={{ '--delay': `${index * 100}ms` }}
            >
              {/* Top accent line */}
              <div
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-green to-green-accent transition-transform duration-500 origin-left"
                style={{
                  transform: hoveredId === val.id ? 'scaleX(1)' : 'scaleX(0)',
                }}
              />

              {/* Background glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{
                  background: 'radial-gradient(circle at 50% 0%, rgba(46,125,50,0.06), transparent 70%)',
                }}
              />

              {/* Icon */}
              <div className="relative w-16 h-16 grid place-items-center rounded-2xl bg-green/8 text-green mt-2 transition-all duration-500 group-hover:bg-green group-hover:text-white group-hover:shadow-[0_8px_20px_rgba(46,125,50,0.3)] group-hover:scale-110">
                <svg viewBox="0 0 48 48" className="w-[34px] h-[34px] icon-stroke" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {val.icon}
                </svg>
              </div>

              {/* Number indicator */}
              <span className="absolute top-6 right-6 text-[4rem] font-bold leading-none text-gray-100 transition-all duration-500 group-hover:text-green/8">
                {String(index + 1).padStart(2, '0')}
              </span>

              <h3 className="relative mt-[22px] mb-3 text-gray-900 text-[1.2rem] leading-[1.25] font-bold">
                {val.title}
              </h3>

              <p className="relative m-0 text-gray-600 text-[0.93rem] leading-relaxed">
                {val.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
