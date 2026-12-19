'use client';

import { useState } from 'react';
import SocialLink, { socialLinks } from './SocialLink';
import { createWhatsAppInquiryUrl, inquiryFields } from '../_lib/whatsapp';

const address = '16 de Septiembre, Vicente Riva Palacio, 56200 Vicente Riva Palacio, Méx.';
const phone = '+52 1 55 3932 7106';
const email = 'ventas@siemprealcachofa.com.mx';

export default function ContactSection({ productId, onProductChange }) {
  const [submittedInquiry, setSubmittedInquiry] = useState(null);
  const [focusedField, setFocusedField] = useState(null);
  const whatsappUrl = submittedInquiry?.productId === productId ? submittedInquiry?.url : null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    const url = createWhatsAppInquiryUrl(new FormData(form));
    setSubmittedInquiry({ productId, url });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const contactInfo = [
    {
      label: 'Dirección',
      value: address,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
      icon: (
        <>
          <path d="M12 21s7-5.4 7-12a7 7 0 0 0-14 0c0 6.6 7 12 7 12Z" />
          <path d="M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
        </>
      ),
    },
    {
      label: 'Teléfono',
      value: phone,
      href: `tel:${phone.replaceAll(' ', '')}`,
      icon: (
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.7 19.7 0 0 1-8.6-3.1 19.3 19.3 0 0 1-6-6A19.7 19.7 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6.1 6.1l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
      ),
    },
    {
      label: 'Correo',
      value: email,
      href: `mailto:${email}`,
      icon: (
        <>
          <path d="M4 4h16v16H4z" />
          <path d="m4 7 8 6 8-6" />
        </>
      ),
    },
    {
      label: 'Horario',
      value: 'Lunes a viernes · 8:00 a 18:00',
      icon: (
        <>
          <path d="M12 7v5l3 2" />
          <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" />
        </>
      ),
    },
  ];

  return (
    <section id="contacto" className="py-20 pb-[108px] max-md:py-12 relative overflow-clip" aria-label="Contacto">
      {/* Decorative */}
      <div className="decoration-circle w-[400px] h-[400px] top-[10%] -left-[200px]" />
      <div className="decoration-circle w-[300px] h-[300px] bottom-[5%] -right-[150px]" />

      <div className="w-[min(1120px,calc(100%-48px))] max-md:w-[min(1120px,calc(100%-32px))] mx-auto grid grid-cols-[0.82fr_1.18fr] gap-8 items-start max-[980px]:grid-cols-1">

        {/* Left Sidebar */}
        <div className="min-w-0 sticky top-[120px] grid grid-cols-1 gap-7 max-[980px]:static" data-animate="fade-left">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-[40px] h-[2px] bg-green rounded-full" />
              <p className="m-0 text-green text-[0.78rem] font-bold uppercase tracking-wider">Contacto</p>
            </div>
            <h2 className="m-0 mt-2 text-text text-[2.5rem] leading-[1.14] font-bold max-[980px]:text-[2.15rem] max-sm:text-[1.875rem]">
              Hablemos de tu siguiente abastecimiento.
            </h2>
            <p className="mt-4 text-muted text-[0.97rem] leading-relaxed">
              Respuesta ágil y atención directa para tu operación.
            </p>
          </div>

          {/* Contact info card */}
          <aside className="min-w-0 rounded-2xl shadow-[0_18px_45px_rgba(20,42,24,0.08)] bg-white border border-green/8 p-[30px] max-md:p-5 transition-all duration-500 hover:shadow-[0_25px_55px_rgba(20,42,24,0.12)]">
            <h3 className="m-0 mb-6 text-text text-[1.2rem] font-bold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green animate-glow-pulse" />
              Información de contacto
            </h3>

            <ul className="m-0 p-0 list-none grid gap-[22px]">
              {contactInfo.map((item, i) => (
                <li key={i} className="flex items-center gap-4 group">
                  <div className="w-[44px] h-[44px] flex-shrink-0 grid place-items-center rounded-xl bg-green/8 text-green transition-all duration-300 group-hover:bg-green group-hover:text-white group-hover:scale-110 group-hover:shadow-md">
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="w-[22px] h-[22px] icon-stroke" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      {item.icon}
                    </svg>
                  </div>
                  <div className="min-w-0 [overflow-wrap:anywhere]">
                    <p className="m-0 text-text/70 text-[0.8rem] font-semibold uppercase tracking-wider">{item.label}</p>
                    <p className="m-0 text-text text-[0.93rem] mt-0.5">
                      {item.href ? (
                        <a href={item.href} className="underline-offset-4 hover:text-green hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green">
                          {item.value}
                        </a>
                      ) : item.value}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            {/* Social links */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              <p className="m-0 mb-3 text-text/70 text-[0.78rem] font-semibold uppercase tracking-wider">Conecta con nosotros</p>
              <div className="flex flex-wrap gap-3" role="group" aria-label="Redes sociales">
                {socialLinks.map((social) => (
                  <SocialLink key={social.platform} {...social} />
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Right Form */}
        <form
          id="formulario"
          onSubmit={handleSubmit}
          onChange={() => setSubmittedInquiry(null)}
          aria-describedby="whatsapp-form-help"
          className="min-w-0 rounded-2xl shadow-[0_18px_45px_rgba(20,42,24,0.08)] bg-white border border-green/8 p-5 sm:p-[30px] md:p-[36px] transition-all duration-500 hover:shadow-[0_25px_55px_rgba(20,42,24,0.12)]"
          data-animate="fade-right"
        >
          <h3 className="m-0 mb-6 text-text text-[1.2rem] font-bold">
            Hablemos por WhatsApp
          </h3>

          <div className="grid grid-cols-2 gap-[18px] max-md:grid-cols-1">
            {inquiryFields.map((field) => (
              <div
                key={field.id}
                className={`flex min-w-0 flex-col gap-2 ${field.colSpan === 2 ? 'col-span-2 max-md:col-span-1' : ''}`}
              >
                <label
                  htmlFor={field.id}
                  className={`text-[0.83rem] font-semibold transition-colors duration-300 ${
                    focusedField === field.id ? 'text-green' : 'text-text/70'
                  }`}
                >
                  {field.label}
                </label>

                {field.type === 'textarea' ? (
                  <textarea
                    id={field.id}
                    name={field.id}
                    rows={4}
                    className="p-4 rounded-xl border border-gray-200 bg-gray-50/50 text-text outline-none focus:border-green focus:bg-white focus:shadow-[0_0_0_4px_rgba(102,187,106,0.12)] transition-all duration-300 resize-none"
                    onFocus={() => setFocusedField(field.id)}
                    onBlur={() => setFocusedField(null)}
                    required
                  />
                ) : field.type === 'select' ? (
                  <select
                    id={field.id}
                    name={field.id}
                    value={field.id === 'producto' ? productId : undefined}
                    onChange={field.id === 'producto' ? (event) => onProductChange(event.target.value) : undefined}
                    className="h-[52px] min-w-0 w-full truncate px-4 rounded-xl border border-gray-200 bg-gray-50/50 text-text outline-none focus:border-green focus:bg-white focus:shadow-[0_0_0_4px_rgba(102,187,106,0.12)] transition-all duration-300"
                    onFocus={() => setFocusedField(field.id)}
                    onBlur={() => setFocusedField(null)}
                    required
                  >
                    {field.options.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={field.id}
                    name={field.id}
                    autoComplete={field.autoComplete}
                    type={field.type}
                    className="h-[52px] px-4 rounded-xl border border-gray-200 bg-gray-50/50 text-text outline-none focus:border-green focus:bg-white focus:shadow-[0_0_0_4px_rgba(102,187,106,0.12)] transition-all duration-300"
                    onFocus={() => setFocusedField(field.id)}
                    onBlur={() => setFocusedField(null)}
                    required
                  />
                )}
              </div>
            ))}

            {/* Submit button */}
            <div className="col-span-2 max-md:col-span-1 mt-3">
              <button
                type="submit"
                className="group w-full min-h-[58px] px-4 py-3 rounded-full font-bold text-[0.95rem] sm:text-[1.02rem] bg-green text-white shadow-[0_8px_20px_rgba(46,125,50,0.2)] transition-[background-color,box-shadow,transform] duration-200 hover:bg-green-dark hover:shadow-[0_12px_28px_rgba(46,125,50,0.3)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green"
              >
                <span className="inline-flex items-center justify-center gap-2">
                  Continuar en WhatsApp
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </button>
            </div>

            <div className="col-span-2 max-md:col-span-1 mt-1">
              <p id="whatsapp-form-help" className="m-0 text-center text-muted text-[0.82rem] leading-relaxed">
                Revisa y envía tu mensaje en WhatsApp.
              </p>
              <div role="status" aria-live="polite">
                {whatsappUrl && (
                  <p className="mt-4 mb-0 text-center text-green-dark text-[0.85rem] leading-relaxed">
                    Tu mensaje está preparado. Si WhatsApp no se abrió,{' '}
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green">
                      abre el mensaje aquí
                    </a>.
                  </p>
                )}
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
