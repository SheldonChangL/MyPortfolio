import { useTranslation } from 'react-i18next';
import { contact } from '../content';

const Contact = () => {
  const { t } = useTranslation();

  return (
    <footer id="contact" className="contact-section" aria-labelledby="contact-title">
      <p className="section-index">05 / {t('contact')}</p>
      <div>
        <h2 id="contact-title">{t('contactTitle')}</h2>
        <p>{t('contactCopy')}</p>
      </div>
      <a href={`mailto:${contact.email}`}>{contact.email}<span aria-hidden="true">↗</span></a>
      <small>© 2026 Wen Lung Chang · Taipei, Taiwan</small>
    </footer>
  );
};

export default Contact;
