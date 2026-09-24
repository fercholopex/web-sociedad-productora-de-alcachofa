'use client';

import { useState } from 'react';

export default function ProductsSection() {
  const [hoveredId, setHoveredId] = useState(null);

  const products = [
    {
      id: 'alcachofa',
      title: 'Alcachofa',
      desc: 'Selección premium con textura firme, sabor limpio y presencia ideal para alta cocina.',
      image: '/product-alcachofa.png',
      featured: true,
      color: '#2E7D32',
    },
    {
      id: 'esparrago',
      title: 'Espárrago',
      desc: 'Frescura y calidad en tallos uniformes, pensados para servicio constante y emplatado fino.',
      image: '/product-esparrago.png',
      featured: false,
      color: '#558B2F',
    },
    {
      id: 'arugula',
      title: 'Arúgula',
      desc: 'Ideal para alta cocina: hoja vibrante, perfil aromático y frescura lista para crear contraste.',
      image: '/product-arugula.png',
      featured: false,
      color: '#33691E',
    },
  ];

  return (
    <section id="productos" className="py-20 pb-[108px] max-md:py-12 relative overflow-hidden" aria-label="Productos">
      {/* Decorative background */}
      <div className="decoration-circle w-[500px] h-[500px] top-[20%] -right-[200px]" />

      <div className="w-[min(1120px,calc(100%-48px))] max-md:w-[min(1120px,calc(100%-32px))] mx-auto">
        {/* Section header */}
        <div className="text-center mb-14" data-animate="fade-up">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-[40px] h-[2px] bg-green rounded-full" />
            <p className="m-0 text-green text-[0.78rem] font-bold uppercase tracking-wider">
              Lo que cultivamos
            </p>
            <div className="w-[40px] h-[2px] bg-green rounded-full" />
          </div>
          <h2 className="m-0 text-text text-[2.7rem] leading-[1.14] font-bold max-[980px]:text-[2.15rem]">
            Nuestros Productos
          </h2>
          <p className="max-w-[560px] mx-auto mt-4 text-muted">
            Vegetales seleccionados para la excelencia culinaria, del campo a tu cocina.
          </p>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-3 gap-7 max-[980px]:grid-cols-2 max-md:grid-cols-1">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="product-card group relative rounded-3xl overflow-hidden bg-white border border-gray-200/80 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_25px_50px_rgba(0,0,0,0.12)]"
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
              data-animate="fade-up"
              style={{ '--delay': `${index * 120}ms` }}
            >
              {/* Image container */}
              <div className="relative h-[240px] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover product-card-img"
                />
                {/* Overlay gradient */}
                <div
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(180deg, transparent 30%, ${product.color}CC 100%)`,
                    opacity: hoveredId === product.id ? 0.9 : 0.6,
                  }}
                />
                {/* Featured badge */}
                {product.featured && (
                  <div className="absolute top-4 left-4 py-1.5 px-3 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-[0.72rem] font-bold uppercase tracking-wider">
                    ⭐ Premium
                  </div>
                )}
                {/* Title overlay on image */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white text-[1.8rem] font-bold leading-tight drop-shadow-lg">
                    {product.title}
                  </h3>
                </div>
              </div>

              {/* Card body */}
              <div className="relative p-6 card-shimmer">
                <p className="text-gray-600 text-[0.95rem] leading-relaxed mb-4">
                  {product.desc}
                </p>
                <a
                  href="#formulario"
                  className="inline-flex items-center gap-2 text-green font-semibold text-[0.9rem] transition-all duration-300 group-hover:gap-3"
                >
                  Solicitar cotización
                  <svg viewBox="0 0 24 24" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>

              {/* Animated border accent */}
              <div
                className="absolute bottom-0 left-0 right-0 h-[3px] transition-transform duration-500 origin-left"
                style={{
                  background: `linear-gradient(90deg, ${product.color}, #66BB6A)`,
                  transform: hoveredId === product.id ? 'scaleX(1)' : 'scaleX(0)',
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
