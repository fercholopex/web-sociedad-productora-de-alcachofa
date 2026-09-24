export default function Footer() {
  const year = new Date().getFullYear();

  const footerLinks = [
    { href: '#productos', label: 'Productos' },
    { href: '#elegirnos', label: 'Calidad' },
    { href: '#contacto', label: 'Contacto' },
    { href: '#', label: 'Aviso de Privacidad' },
  ];

  return (
    <footer className="relative py-[48px] border-t border-white/5 bg-footer text-white/65 overflow-hidden">
      {/* Subtle gradient accent */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px]"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(46,125,50,0.4), transparent)' }}
      />

      <div className="w-[min(1120px,calc(100%-48px))] mx-auto">
        <div className="flex items-center justify-between gap-8 max-[980px]:flex-col max-[980px]:items-start max-md:pr-[72px]">
          {/* Brand */}
          <a href="#inicio" className="inline-flex items-center gap-3 font-bold text-white group transition-all duration-300">
            <div className="w-[42px] h-[42px] grid place-items-center rounded-full bg-white/5 transition-all duration-300 group-hover:bg-green/20">
              <img src="/logo.svg" alt="" className="w-[26px] brightness-0 invert transition-transform duration-300 group-hover:scale-110" />
            </div>
            <span className="text-[1.05rem]">Siempre Alcachofa</span>
          </a>

          {/* Links */}
          <div className="flex gap-[24px] text-[0.88rem] max-md:flex-wrap">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative transition-colors duration-300 hover:text-white nav-link-animated"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="m-0 text-[0.82rem] text-white/40">
            © {year} Siempre Alcachofa
          </p>
        </div>
      </div>
    </footer>
  );
}
