'use client';

import { useState, useEffect, useRef } from 'react';
import styles from './Navbar.module.css';

const navLinks = [
  { href: '#productos', label: 'Productos' },
  { href: '#elegirnos', label: 'Calidad' },
  { href: '#contacto', label: 'Contacto' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    let frame = null;
    const updatePosition = () => {
      frame = null;
      setScrolled(window.scrollY > 24);
    };
    const handleScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(updatePosition);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event) => {
      if (!navRef.current?.contains(event.target)) setMenuOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 900px)');
    const handleResize = () => {
      if (desktop.matches) setMenuOpen(false);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    desktop.addEventListener('change', handleResize);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      desktop.removeEventListener('change', handleResize);
    };
  }, [menuOpen]);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header
      ref={navRef}
      className={styles.header}
      data-scrolled={scrolled}
      data-menu-open={menuOpen}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
      }}
    >
      <nav className={styles.nav} aria-label="Navegación principal">
        <a href="#inicio" onClick={handleLinkClick} className={styles.brand}>
          <span className={styles.brandMark}>
            <img src="/logo.svg" alt="" width="28" height="28" />
          </span>
          <span>Siempre Alcachofa</span>
        </a>

        <button
          ref={toggleRef}
          type="button"
          className={styles.toggle}
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          <span className={styles.toggleLines} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>

        <div id="main-navigation" className={styles.menu}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className={styles.link}
            >
              {link.label}
            </a>
          ))}
          <a href="#formulario" onClick={handleLinkClick} className={styles.cta}>
            Solicitar información
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </a>
        </div>
      </nav>
    </header>
  );
}
