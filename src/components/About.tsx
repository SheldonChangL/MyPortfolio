import { useTranslation } from 'react-i18next';

const pillars = [
  ['pillarArchitectureTitle', 'pillarArchitectureBody'],
  ['pillarDeliveryTitle', 'pillarDeliveryBody'],
  ['pillarTeamTitle', 'pillarTeamBody'],
];

export default function About() {
  const { t } = useTranslation();

  return (
    <section id="about" className="wrap film-section" aria-labelledby="about-title">
      <div className="section-head">
        <h2 id="about-title">{t('aboutTitle')}</h2>
        <p>{t('bio')}</p>
      </div>
      <div className="principles">
        {pillars.map(([title, body]) => (
          <article key={title}>
            <h3>{t(title)}</h3>
            <p>{t(body)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
