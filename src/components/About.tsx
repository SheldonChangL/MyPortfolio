import { useTranslation } from 'react-i18next';
import { contact } from '../content';

const About = () => {
  const { t } = useTranslation();
  const pillars = [
    ['01', 'pillarArchitectureTitle', 'pillarArchitectureBody'],
    ['02', 'pillarDeliveryTitle', 'pillarDeliveryBody'],
    ['03', 'pillarTeamTitle', 'pillarTeamBody'],
  ];

  return (
    <section id="about" className="section operating-section" aria-labelledby="about-title">
      <div className="section-heading">
        <p className="section-index">01 / {t('aboutEyebrow')}</p>
        <h2 id="about-title">{t('aboutTitle')}</h2>
        <p>{t('managementIntro')}</p>
      </div>

      <div className="pillar-list">
        {pillars.map(([number, title, body]) => (
          <article className="pillar" key={number}>
            <span>{number}</span>
            <h3>{t(title)}</h3>
            <p>{t(body)}</p>
          </article>
        ))}
      </div>

      <div className="profile-strip">
        <p>{t('bio')}</p>
        <dl>
          <div><dt>{t('company')}</dt><dd>{t('companyName')}</dd></div>
          <div><dt>{t('education')}</dt><dd>{t('educationName')}</dd></div>
          <div><dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
        </dl>
      </div>
    </section>
  );
};

export default About;
