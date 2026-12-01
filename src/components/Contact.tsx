import { useTranslation } from 'react-i18next';
import { contact } from '../content';

export default function Contact() {
  const { t } = useTranslation();

  return (
    <footer id="contact" aria-labelledby="contact-title">
      <div className="wrap contact">
        <div>
          <h2 id="contact-title">{t('contactTitle')}</h2>
          <p>{t('contactCopy')}</p>
          <a className="primary-link" href={`mailto:${contact.email}`}>
            {contact.email} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <a className="text-link back-top" href="#hero">{t('backToTop')} <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}
