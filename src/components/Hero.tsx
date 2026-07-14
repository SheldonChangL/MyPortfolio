import { useTranslation } from 'react-i18next';
import { contact } from '../content';
import BlueprintGraphic from './BlueprintGraphic';

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section id="hero" className="hero-section" aria-labelledby="hero-title">
      <div className="hero-grid" aria-hidden="true" />
      <BlueprintGraphic />

      <div className="hero-content">
        <p className="hero-kicker">{t('heroKicker')}</p>
        <h1 id="hero-title">{t('displayName')}</h1>
        <div className="hero-rule" aria-hidden="true" />
        <p className="hero-role">{t('jobTitle_manager')}</p>
        <p className="hero-focus">{t('managerFocus')}</p>
        <p className="hero-summary">{t('heroSubtitle')}</p>
        <div className="hero-actions">
          <a className="primary-link" href="#projects">{t('selectedWork')} <span aria-hidden="true">↘</span></a>
          <a className="text-link" href={`mailto:${contact.email}`}>{t('contact')}</a>
        </div>
      </div>

      <div className="hero-portrait" aria-hidden="true">
        <img src="/Self.png" alt="" />
      </div>

      <div className="hero-location" aria-hidden="true">
        <span>TAIPEI</span><span>25°02′N</span><span>2026</span>
      </div>

      <nav className="hero-index" aria-label="Featured work">
        <a href="#automotive-experience"><span>01</span>{t('automotiveExperience')}</a>
        <a href="#ai-delivery-systems"><span>02</span>{t('aiDeliverySystems')}</a>
        <a href="#products-platforms"><span>03</span>{t('productsPlatforms')}</a>
      </nav>
    </section>
  );
};

export default Hero;
