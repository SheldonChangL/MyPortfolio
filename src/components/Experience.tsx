import { useTranslation } from 'react-i18next';
import { promotionDate } from '../content';

interface Role {
  titleKey: string;
  start: string;
  end?: string;
  responsibilityKeys?: string[];
  contributionKeys?: string[];
  technologies?: string[];
  projectKeys?: Array<{ name: string; role: string; technologies: string[] }>;
}

interface Company {
  companyKey: string;
  locationKey: string;
  roles: Role[];
}

const companies: Company[] = [
  {
    companyKey: 'companyName_Jet',
    locationKey: 'location_Jet',
    roles: [
      {
        titleKey: 'jobTitle_manager',
        start: promotionDate,
        responsibilityKeys: [
          'responsibility_manager_1', 'responsibility_manager_2',
          'responsibility_manager_3', 'responsibility_manager_4',
        ],
        technologies: ['Product Planning', 'Architecture', 'Firmware / App / Cloud', 'AWS', 'AI-assisted Delivery'],
      },
      {
        titleKey: 'jobTitle_am',
        start: '2021-07',
        end: promotionDate,
        responsibilityKeys: [
          'responsibility_am_1', 'responsibility_am_2',
          'responsibility_am_3', 'responsibility_am_4',
        ],
        contributionKeys: ['contribution_am_1', 'contribution_am_2'],
        technologies: ['AWS', 'Node.js', 'EC2', 'Nginx', 'Express.js', 'PM2', 'TypeScript'],
      },
      {
        titleKey: 'jobTitle_sse',
        start: '2017-11',
        end: '2021-07',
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
      start: '2013-11',
      end: '2017-11',
      projectKeys: [
        { name: 'project_Ami_2', role: 'role_Ami_2', technologies: ['Java', 'Android Framework'] },
        { name: 'project_Ami_3', role: 'role_Ami_3', technologies: ['Java', 'Android Studio'] },
        { name: 'project_Ami_1', role: 'role_Ami_1', technologies: ['Java', 'SpringMVC', 'MySQL', 'MongoDB'] },
      ],
    }],
  },
];
const skills = ['skill1', 'skill2', 'skill3', 'skill4', 'skill5', 'skill6', 'skill7'];

export default function Experience() {
  const { t } = useTranslation();

  return (
    <section id="experience" className="wrap film-section" aria-labelledby="experience-title">
      <div className="section-head">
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
                <section className="career-role" key={role.titleKey}>
                  <div className="role-meta">
                    <h4>{t(role.titleKey)}</h4>
                    <p className="meta">
                      <time dateTime={role.start}>{role.start}</time>{' — '}
                      {role.end ? <time dateTime={role.end}>{role.end}</time> : t('present')}
                    </p>
                  </div>

                  {role.technologies && (
                    <ul className="tech" role="list">
                      {role.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                    </ul>
                  )}

                  {role.responsibilityKeys && (
                    <ul className="responsibility-list">
                      {role.responsibilityKeys.map((key) => <li key={key}>{t(key)}</li>)}
                    </ul>
                  )}

                  {role.contributionKeys && (
                    <>
                      <h5 className="list-label">{t('contributionsLabel')}</h5>
                      <ul className="responsibility-list">
                        {role.contributionKeys.map((key) => <li key={key}>{t(key)}</li>)}
                      </ul>
                    </>
                  )}

                  {role.projectKeys && (
                    <div className="early-projects">
                      {role.projectKeys.map((project) => (
                        <article key={project.name}>
                          <h5>{t(project.name)}</h5>
                          <p><span className="position">{t(project.role)}</span> · {project.technologies.join(' · ')}</p>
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
      <div className="credentials">
        <article>
          <h3>{t('skillsTitle')}</h3>
          <ul className="tech" role="list">{skills.map((skill) => <li key={skill}>{t(skill)}</li>)}</ul>
        </article>
        <article>
          <h3>{t('education')}</h3>
          <p>{t('educationName')}</p>
        </article>
      </div>
    </section>
  );
}
