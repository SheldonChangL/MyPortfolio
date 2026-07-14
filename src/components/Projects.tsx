import { ArrowUpRightIcon } from '@heroicons/react/24/outline';
import { useTranslation } from 'react-i18next';
import { featuredProjects, productProjects, type PortfolioProject } from '../content';

const ProjectGlyph = ({ visual }: Pick<PortfolioProject, 'visual'>) => (
  <div className="project-glyph" data-visual={visual} aria-hidden="true">
    <span /><span /><span />
    <i /><i />
  </div>
);

const Projects = () => {
  const { t } = useTranslation();

  return (
    <section id="projects" className="section projects-section" aria-labelledby="projects-title">
      <div className="section-heading project-heading">
        <p className="section-index">02 / {t('selectedWork')}</p>
        <h2 id="projects-title">{t('selectedWork')}</h2>
        <p>{t('projectsIntro')}</p>
      </div>

      <div className="featured-projects">
        {featuredProjects.map((project, index) => (
          <a
            id={project.id}
            className="featured-project"
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            key={project.id}
          >
            <span className="project-number">0{index + 1}</span>
            <div className="project-copy">
              <p>{project.technologies.join(' / ')}</p>
              <h3>{t(project.nameKey)}</h3>
              <p className="project-description">{t(project.descriptionKey)}</p>
              {project.architectureKey && <p className="project-architecture">{t(project.architectureKey)}</p>}
            </div>
            <ProjectGlyph visual={project.visual} />
            <ArrowUpRightIcon className="project-arrow" aria-hidden="true" />
            <span className="sr-only"> — {t('viewProject')}</span>
          </a>
        ))}
      </div>

      <div id="products-platforms" className="project-archive">
        <div className="archive-heading">
          <p className="section-index">03</p>
          <h3>{t('projectArchive')}</h3>
        </div>
        <div className="archive-list">
          {productProjects.map((project) => (
            <a href={project.link} target="_blank" rel="noopener noreferrer" key={project.id}>
              <div>
                <h4>{t(project.nameKey)}</h4>
                <p>{t(project.descriptionKey)}</p>
              </div>
              <ul aria-label="Technologies">
                {project.technologies.slice(0, 4).map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
              <ArrowUpRightIcon aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
