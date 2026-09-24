import styles from './SocialLink.module.css';
import { WHATSAPP_URL } from '../_lib/whatsapp';

export const socialLinks = [
  {
    platform: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/texcocoedomex/',
  },
  {
    platform: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/siempre_alcachofa/',
  },
  {
    platform: 'whatsapp',
    label: 'WhatsApp',
    href: WHATSAPP_URL,
  },
];

function SocialIcon({ platform }) {
  if (platform === 'facebook') {
    return (
      <path fill="currentColor" d="M14.2 22v-9.1h3.05l.46-3.55H14.2V7.08c0-1.03.28-1.73 1.76-1.73h1.88V2.17A25.2 25.2 0 0 0 15.1 2c-2.71 0-4.56 1.65-4.56 4.68v2.67H7.48v3.55h3.06V22h3.66Z" />
    );
  }

  if (platform === 'instagram') {
    return (
      <g fill="none" stroke="currentColor" strokeWidth="1.9">
        <rect x="3" y="3" width="18" height="18" rx="5.2" />
        <circle cx="12" cy="12" r="4.1" />
        <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
      </g>
    );
  }

  return (
    <>
      <path d="M12 2a10 10 0 0 0-8.66 15L2 22l5.15-1.35A10 10 0 1 0 12 2Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path fill="currentColor" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.18-.3-.02-.46.13-.61.13-.13.3-.35.44-.52.15-.17.2-.3.3-.5.1-.19.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37s-1.04 1.02-1.04 2.48 1.06 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.58-.09 1.76-.72 2.01-1.42.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
    </>
  );
}

export default function SocialLink({ platform, label, href, floating = false }) {
  return (
    <a
      className={`${styles.link}${floating ? ` ${styles.floatingLink}` : ''}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (abre en una pestaña nueva)`}
    >
      <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <SocialIcon platform={platform} />
      </svg>
    </a>
  );
}
