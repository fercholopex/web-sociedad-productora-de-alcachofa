import SocialLink, { socialLinks } from './SocialLink';
import styles from './SocialLink.module.css';

export default function WhatsAppButton() {
  const whatsapp = socialLinks.find((social) => social.platform === 'whatsapp');

  return (
    <div className={styles.floating}>
      <span className={styles.tooltip} aria-hidden="true">Hablemos por WhatsApp</span>
      <SocialLink {...whatsapp} label="Contactar por WhatsApp" floating />
    </div>
  );
}
