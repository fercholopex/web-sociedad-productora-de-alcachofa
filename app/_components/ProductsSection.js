'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { products } from '../_lib/products';
import styles from './ProductsSection.module.css';

const freshProduce = products.filter((product) => !product.format);
const specialties = products.filter((product) => product.format);

const formatIcons = {
  jar: 'M6 3h12v4H6zM8 7c0 2-3 2-3 5v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7c0-3-3-3-3-5M5 12h14M5 17h14',
  bottle: 'M9 2h6v3H9zM10 5v3c0 2-3.5 2.5-3.5 5v7a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-7c0-2.5-3.5-3-3.5-5V5M7 13h10M7 18h10',
  pouch: 'M4 3h16l-1 5 1 13H4L5 8zM5 7h14M5 18h14M9 12l3 3 4-5',
  tea: 'M3 9h14v4a7 7 0 0 1-14 0zM17 10h2a3 3 0 0 1 0 6h-2M3 21h16M8 6c2-2-2-2 0-4m5 4c2-2-2-2 0-4',
};

function QuoteLink({ product, onQuote, expanded = false }) {
  return (
    <a
      href="#formulario"
      className={expanded ? styles.quoteButton : styles.quote}
      onClick={() => onQuote(product.id)}
      aria-label={`Solicitar cotización de ${product.title}`}
    >
      Solicitar cotización
      <svg viewBox="0 0 24 24" width="18" height="18" className="icon-stroke" aria-hidden="true">
        <path d="M4 12h16m-6-6 6 6-6 6" />
      </svg>
    </a>
  );
}

function ProductPhoto({ product }) {
  const isPackaged = Boolean(product.format);

  return (
    <Image
      unoptimized
      src={product.image}
      alt={product.title}
      width={isPackaged ? 864 : 1024}
      height={isPackaged ? 1152 : 1024}
    />
  );
}

function PhotoButton({ product, onPreview }) {
  return (
    <button
      type="button"
      className={styles.photo}
      onClick={() => onPreview(product)}
      aria-label={`Ampliar foto de ${product.title}`}
      aria-haspopup="dialog"
    >
      <ProductPhoto product={product} />
    </button>
  );
}

function FreshCard({ product, onPreview, onQuote }) {
  return (
    <article className={styles.card}>
      <header className={styles.fresh} style={{ '--accent': product.accent }}>
        <PhotoButton product={product} onPreview={onPreview} />
        {product.featured && <span className={styles.badge}>★ Premium</span>}
        <h3>{product.title}</h3>
      </header>
      <div className={styles.info}>
        <p>{product.description}</p>
        <QuoteLink product={product} onQuote={onQuote} />
      </div>
    </article>
  );
}

function SpecialtyCard({ product, onPreview, onQuote, visible }) {
  return (
    <article className={`${styles.card} ${styles.specialty}`} inert={!visible}>
      <PhotoButton product={product} onPreview={onPreview} />
      <div className={styles.caption}>
        <p className={styles.presentation}>
          <svg viewBox="0 0 24 24" width="20" height="20" className="icon-stroke-thin" aria-hidden="true">
            <path d={formatIcons[product.format]} />
          </svg>
          {product.presentation}
        </p>
        <h4>{product.title}</h4>
        <p className={styles.serving}>{product.serving}</p>
        <QuoteLink product={product} onQuote={onQuote} />
      </div>
    </article>
  );
}

function SpecialtyCarousel({ onPreview, onQuote }) {
  const track = useRef(null);
  const [first, setFirst] = useState(0);
  const [visibleCount, setVisibleCount] = useState(2);
  const positions = specialties.length - visibleCount + 1;

  useEffect(() => {
    const strip = track.current;
    const [firstCard, secondCard] = strip.children;

    // Measure the actual spacing so swipes, arrows and breakpoints stay in sync.
    const syncPosition = () => {
      const step = secondCard.offsetLeft - firstCard.offsetLeft;
      if (!step) return;
      const last = Math.round((strip.scrollWidth - strip.clientWidth) / step);
      setVisibleCount(specialties.length - last);
      setFirst(Math.max(0, Math.min(last, Math.round(strip.scrollLeft / step))));
    };

    const observer = new ResizeObserver(syncPosition);
    observer.observe(strip);
    observer.observe(firstCard);
    strip.addEventListener('scroll', syncPosition, { passive: true });
    return () => {
      observer.disconnect();
      strip.removeEventListener('scroll', syncPosition);
    };
  }, []);

  function show(position) {
    const strip = track.current;
    const target = strip.children[(position + positions) % positions];
    strip.scrollTo({ left: target.offsetLeft - strip.children[0].offsetLeft });
  }

  function handleKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const keys = { ArrowLeft: first - 1, ArrowRight: first + 1, Home: 0, End: positions - 1 };
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    if (track.current.contains(event.target)) track.current.focus({ preventScroll: true });
    show(keys[event.key]);
  }

  return (
    <section
      className={styles.carousel}
      aria-labelledby="specialties-title"
      aria-roledescription="carrusel"
      onKeyDown={handleKeyDown}
    >
      <h3 id="specialties-title" className={styles.specialtiesTitle}>Especialidades de alcachofa</h3>
      <div
        id="specialties-track"
        className={styles.track}
        ref={track}
        tabIndex={0}
        role="group"
        aria-label="Especialidades. Usa las flechas para cambiar de producto."
      >
        {specialties.map((product, index) => (
          <SpecialtyCard
            key={product.id}
            product={product}
            onPreview={onPreview}
            onQuote={onQuote}
            visible={index >= first && index < first + visibleCount}
          />
        ))}
      </div>
      <div className={styles.controls}>
        <button type="button" className={styles.arrow} onClick={() => show(first - 1)} aria-controls="specialties-track" aria-label="Especialidad anterior">
          <svg viewBox="0 0 24 24" width="20" height="20" className="icon-stroke" aria-hidden="true">
            <path d="M20 12H4m6-6-6 6 6 6" />
          </svg>
        </button>
        <div className={styles.dots}>
          {specialties.slice(0, positions).map((product, index) => (
            <button
              key={product.id}
              type="button"
              className={styles.dot}
              aria-label={`Mostrar desde ${product.title}`}
              aria-controls="specialties-track"
              aria-current={index === first ? 'true' : undefined}
              onClick={() => show(index)}
            />
          ))}
        </div>
        <button type="button" className={styles.arrow} onClick={() => show(first + 1)} aria-controls="specialties-track" aria-label="Siguiente especialidad">
          <svg viewBox="0 0 24 24" width="20" height="20" className="icon-stroke" aria-hidden="true">
            <path d="M4 12h16m-6-6 6 6-6 6" />
          </svg>
        </button>
        <span className="sr-only" role="status">
          {specialties.slice(first, first + visibleCount).map((product) => product.title).join(', ')}
        </span>
      </div>
    </section>
  );
}

function ProductDetails({ product, onClose, onQuote }) {
  const dialog = useRef(null);

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby="product-name"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current.close();
      }}
    >
      <div className={styles.details}>
        <button
          type="button"
          className={styles.close}
          onClick={() => dialog.current.close()}
          aria-label="Cerrar"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" className="icon-stroke" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
        <ProductPhoto product={product} />
        <div className={styles.copy}>
          <h3 id="product-name">{product.title}</h3>
          {product.presentation && (
            <p className={styles.format}>
              {product.presentation}
              {product.drainedWeight && ` · Masa drenada ${product.drainedWeight}`}
            </p>
          )}
          <p>{product.description}</p>
          <QuoteLink
            product={product}
            expanded
            onQuote={(id) => {
              dialog.current.close();
              onQuote(id);
            }}
          />
        </div>
      </div>
    </dialog>
  );
}

export default function ProductsSection({ onQuote }) {
  const [preview, setPreview] = useState(null);

  return (
    <section id="productos" className={styles.section} aria-labelledby="catalog-title">
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>Del campo a tu mesa</p>
          <h2 id="catalog-title">Nuestros productos</h2>
        </div>

        <div className={styles.grid}>
          {freshProduce.map((product) => (
            <FreshCard key={product.id} product={product} onPreview={setPreview} onQuote={onQuote} />
          ))}
        </div>

        <SpecialtyCarousel onPreview={setPreview} onQuote={onQuote} />
      </div>

      {preview && (
        <ProductDetails product={preview} onClose={() => setPreview(null)} onQuote={onQuote} />
      )}
    </section>
  );
}
