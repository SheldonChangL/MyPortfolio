import { useTranslation } from 'react-i18next';
import portrait from '../assets/portrait.webp';

export default function Hero() {
  const { t, i18n } = useTranslation();
  const isChinese = i18n.resolvedLanguage === 'zh';

  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      <div className="hero-portrait">
        <img src={portrait} width={672} height={922} alt={t('portraitAlt')} fetchPriority="high" />
      </div>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="meta">{t('locationName')}</p>
          <h1 id="hero-title">{t('displayName')}</h1>
          <p className="alternate" lang={isChinese ? 'en' : 'zh-Hant'}>
            {t('displayName', { lng: isChinese ? 'en' : 'zh' })}
          </p>
          <p className="role">{t('jobTitle_manager')}</p>
          <p className="intro">{t('heroSubtitle')}</p>
          <div className="hero-actions">
            <a className="primary-link" href="#projects">{t('selectedWork')} <span aria-hidden="true">↓</span></a>
            <a className="text-link" href="#contact">{t('contact')} <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
