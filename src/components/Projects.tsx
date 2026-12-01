import { useTranslation } from 'react-i18next';
import { featuredProjects, productProjects } from '../content';
import type { PortfolioProject } from '../content';

const featuredCategories: Record<string, string> = {
  'automotive-experience': 'automotiveExperience',
  'ai-delivery-systems': 'aiDeliverySystems',
  'knowledge-platform': 'knowledgePlatform',
};

function ProjectDetails({ project }: { project: PortfolioProject }) {
  const { t } = useTranslation();
  const { nameKey, architectureKey, technologies, link } = project;

  return (
    <>
      <details className="case-detail">
        <summary aria-label={`${t('projectArchitecture')} · ${t(nameKey)}`}>{t('projectArchitecture')}</summary>
        <div className="case-body">
          {architectureKey && <p>{t(architectureKey)}</p>}
          <h4>{t('technologiesLabel')}</h4>
          <ul className="tech" role="list">
            {technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        </div>
      </details>
      <a className="source-link" href={link} target="_blank" rel="noopener noreferrer"
        aria-label={`${t('projectSource')} · ${t(nameKey)}`}>
        {t('projectSource')} <span aria-hidden="true">↗</span>
      </a>
    </>
  );
}

export default function Projects() {
  const { t } = useTranslation();

  return (
    <>
      <section id="projects" className="wrap film-section" aria-labelledby="projects-title">
        <div className="section-head">
          <h2 id="projects-title">{t('selectedWork')}</h2>
          <p>{t('projectsIntro')}</p>
        </div>
        <div className="chapters">
          {featuredProjects.map((project, index) => (
            <article id={project.id} className="chapter" key={project.id}>
              <div className="chapter-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</div>
              <div className="chapter-copy">
                <p className="meta">{t(featuredCategories[project.id] ?? 'selectedWork')}</p>
                <h3>{t(project.nameKey)}</h3>
                <p className="chapter-intro">{t(project.descriptionKey)}</p>
                <ProjectDetails project={project} />
              </div>
            </article>
          ))}
        </div>
      </section>
      <section id="products-platforms" className="wrap film-section archive" aria-labelledby="archive-title">
        <div className="section-head">
          <h2 id="archive-title">{t('projectArchive')}</h2>
        </div>
        <div className="archive-grid">
          {productProjects.map((project) => (
            <article className="archive-entry" id={project.id} key={project.id}>
              <h3>{t(project.nameKey)}</h3>
              <p>{t(project.descriptionKey)}</p>
              <ProjectDetails project={project} />
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
