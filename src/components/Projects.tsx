import { ArrowUpRightIcon } from '@heroicons/react/24/outline';
import { useTranslation } from 'react-i18next';
import { featuredProjects, productProjects, type PortfolioProject } from '../content';

const AutomotiveIllustration = () => (
  <svg viewBox="0 0 320 180" focusable="false">
    <path className="visual-frame" d="M28 142V82C58 46 103 28 160 28s102 18 132 54v60" />
    <path className="visual-frame" d="M18 142h284M160 30v112" />
    <rect className="visual-primary" x="52" y="61" width="92" height="58" rx="4" />
    <rect className="visual-primary" x="176" y="61" width="92" height="58" rx="4" />
    <path className="visual-detail" d="m91 78 24 13-24 13V78Zm124 0 24 13-24 13V78Z" />
    <path className="visual-primary" d="M41 150c7-23 23-34 47-34h20c24 0 40 11 47 34M165 150c7-23 23-34 47-34h20c24 0 40 11 47 34" />
    <path className="visual-detail" d="M146 145h28l9 18h-46l9-18Z" />
    <circle className="visual-node" cx="160" cy="154" r="3" />
  </svg>
);

const PipelineIllustration = () => (
  <svg viewBox="0 0 320 180" focusable="false">
    <path className="visual-frame" d="M24 24h272v132H24z" />
    <path className="visual-primary" d="M42 55h58v70H42zM132 42h58v42h-58zM132 105h58v32h-58zM222 70h58v42h-58z" />
    <path className="visual-detail" d="M100 90h22m-7-7 7 7-7 7M190 63h22m-7-7 7 7-7 7M190 121h14c10 0 18-8 18-18v-4" />
    <path className="visual-detail" d="M54 71h34M54 81h25M54 91h30" />
    <text className="visual-label" x="146" y="67">PRD</text>
    <text className="visual-label" x="141" y="126">ARCH</text>
    <text className="visual-label" x="234" y="96">SHIP</text>
    <circle className="visual-node" cx="122" cy="90" r="3" />
    <circle className="visual-node" cx="212" cy="63" r="3" />
  </svg>
);

const KnowledgeIllustration = () => (
  <svg viewBox="0 0 320 180" focusable="false">
    <path className="visual-frame" d="M28 30h264v126H28z" />
    <path className="visual-primary" d="M48 62c36-10 67-3 92 20v61c-25-23-56-30-92-20V62Zm184 0c-36-10-67-3-92 20v61c25-23 56-30 92-20V62Z" />
    <path className="visual-detail" d="M64 80c22-4 42 0 60 12M64 94c22-4 42 0 60 12M216 80c-22-4-42 0-60 12M216 94c-22-4-42 0-60 12" />
    <ellipse className="visual-primary" cx="260" cy="46" rx="26" ry="9" />
    <path className="visual-primary" d="M234 46v32c0 5 12 9 26 9s26-4 26-9V46M234 62c0 5 12 9 26 9s26-4 26-9" />
    <circle className="visual-primary" cx="76" cy="42" r="16" />
    <path className="visual-primary" d="m87 53 14 14" />
    <circle className="visual-node" cx="140" cy="82" r="3" />
  </svg>
);

const ProjectGlyph = ({ visual }: Pick<PortfolioProject, 'visual'>) => (
  <div className="project-glyph" aria-hidden="true">
    {visual === 'automotive' && <AutomotiveIllustration />}
    {visual === 'pipeline' && <PipelineIllustration />}
    {visual === 'knowledge' && <KnowledgeIllustration />}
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
