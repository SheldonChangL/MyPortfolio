import { useTranslation } from 'react-i18next';
import { promotionDate } from '../content';

interface Role {
  titleKey: string;
  duration: string;
  responsibilityKeys?: string[];
  technologies?: string[];
  projectKeys?: Array<{ name: string; role: string; description: string; technologies: string[] }>;
}

interface Company {
  companyKey: string;
  locationKey: string;
  roles: Role[];
}

const Experience = () => {
  const { t } = useTranslation();
  const companies: Company[] = [
    {
      companyKey: 'companyName_Jet',
      locationKey: 'location_Jet',
      roles: [
        {
          titleKey: 'jobTitle_manager',
          duration: `${promotionDate} — ${t('present')}`,
          responsibilityKeys: [
            'responsibility_manager_1', 'responsibility_manager_2',
            'responsibility_manager_3', 'responsibility_manager_4',
          ],
          technologies: ['Product Planning', 'Architecture', 'App / Web / Backend', 'AWS', 'CI/CD'],
        },
        {
          titleKey: 'jobTitle_am',
          duration: `2021-07 — ${promotionDate}`,
          responsibilityKeys: [
            'responsibility_am_1', 'responsibility_am_2',
            'responsibility_am_3', 'responsibility_am_4',
          ],
          technologies: ['AWS', 'Node.js', 'EC2', 'Nginx', 'Express.js', 'PM2', 'TypeScript'],
        },
        {
          titleKey: 'jobTitle_sse',
          duration: '2017-11 — 2021-07',
          responsibilityKeys: [
            'responsibility_sse_1', 'responsibility_sse_2',
            'responsibility_sse_3', 'responsibility_sse_4',
          ],
          technologies: ['Android', 'Node.js', 'AngularJS', 'WebSocket'],
        },
      ],
    },
    {
      companyKey: 'companyName_Ami',
      locationKey: 'location_Ami',
      roles: [{
        titleKey: 'jobTitle_se',
        duration: '2013-11 — 2017-11',
        projectKeys: [
          { name: 'project_Ami_1', role: 'role_Ami_1', description: 'description_Ami_1', technologies: ['Java', 'SpringMVC', 'MySQL', 'MongoDB', 'EWS API'] },
          { name: 'project_Ami_2', role: 'role_Ami_2', description: 'description_Ami_2', technologies: ['Java', 'Android Framework'] },
          { name: 'project_Ami_3', role: 'role_Ami_3', description: 'description_Ami_3', technologies: ['Java', 'Android Studio'] },
        ],
      }],
    },
  ];

  return (
    <section id="experience" className="section experience-section" aria-labelledby="experience-title">
      <div className="section-heading">
        <p className="section-index">04 / {t('experience')}</p>
        <h2 id="experience-title">{t('experienceTitle')}</h2>
        <p>{t('experienceSubtitle')}</p>
      </div>

      <div className="career">
        {companies.map((company) => (
          <article className="company" key={company.companyKey}>
            <header>
              <h3>{t(company.companyKey)}</h3>
              <p>{t(company.locationKey)}</p>
            </header>
            <div className="roles">
              {company.roles.map((role) => (
                <section className="role" key={`${role.titleKey}-${role.duration}`}>
                  <div className="role-meta">
                    <h4>{t(role.titleKey)}</h4>
                    <time>{role.duration}</time>
                  </div>

                  {role.technologies && (
                    <ul className="technology-line" aria-label="Technologies and responsibilities">
                      {role.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                    </ul>
                  )}

                  {role.responsibilityKeys && (
                    <ul className="responsibility-list">
                      {role.responsibilityKeys.map((key) => <li key={key}>{t(key)}</li>)}
                    </ul>
                  )}

                  {role.projectKeys && (
                    <div className="early-projects">
                      {role.projectKeys.map((project) => (
                        <article key={project.name}>
                          <p>{t(project.role)}</p>
                          <h5>{t(project.name)}</h5>
                          <p>{t(project.description)}</p>
                          <span>{project.technologies.join(' / ')}</span>
                        </article>
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experience;
