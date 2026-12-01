export interface PortfolioProject {
  id: string;
  nameKey: string;
  descriptionKey: string;
  categoryKey?: string;
  ownershipKey?: string;
  outcomeKey?: string;
  architectureKey?: string;
  technologies: string[];
  link?: string;
  linkLabelKey?: 'linkProductSite' | 'linkSource' | 'linkPress' | 'linkStore';
}

export const contact = {
  email: 'sheldonlikescats@gmail.com',
};

export const promotionDate = '2026-07';

export const featuredProjects: PortfolioProject[] = [
  {
    id: 'guardian-halo',
    nameKey: 'guardianHaloProjectName',
    descriptionKey: 'guardianHaloProjectDescription',
    categoryKey: 'automotiveDelivery',
    ownershipKey: 'guardianHaloProjectOwnership',
    outcomeKey: 'guardianHaloProjectOutcome',
    architectureKey: 'guardianHaloProjectArchitecture',
    technologies: ['Android / Kotlin', 'Node.js / Express', 'PostgreSQL', 'AWS', 'Signed OTA', 'AI-assisted FW / App integration'],
    link: 'https://halo.vigorplus-design.com',
    linkLabelKey: 'linkProductSite',
  },
  {
    id: 'ai-delivery-systems',
    nameKey: 'aiDeliveryProjectName',
    descriptionKey: 'aiDeliveryProjectDescription',
    categoryKey: 'aiDeliverySystems',
    ownershipKey: 'aiDeliveryProjectOwnership',
    outcomeKey: 'aiDeliveryProjectOutcome',
    architectureKey: 'aiDeliveryProjectArchitecture',
    technologies: ['Claude Code', 'Codex', 'MCP', 'Rust', 'Hooks', 'Multi-agent'],
    link: 'https://github.com/SheldonChangL/serialwarden',
    linkLabelKey: 'linkSource',
  },
  {
    id: 'automotive-experience',
    nameKey: 'bentleyProjectName',
    descriptionKey: 'bentleyProjectDescription',
    categoryKey: 'automotiveExperience',
    architectureKey: 'bentleyProjectArchitecture',
    technologies: ['Angular', 'Node.js', 'Yocto Linux', 'WebSocket', 'MCU'],
    link: 'https://www.whichcar.com.au/news/bentley-rear-seats-entertainment-system',
    linkLabelKey: 'linkPress',
  },
];

export const productProjects: PortfolioProject[] = [
  {
    id: 'korean-ready',
    nameKey: 'koreanReadyProjectName',
    descriptionKey: 'koreanReadyProjectDescription',
    architectureKey: 'koreanReadyProjectArchitecture',
    technologies: ['Android', 'Kotlin', 'Jetpack Compose', 'Hilt'],
    link: 'https://play.google.com/store/apps/details?id=chang.sllj.koreanready',
    linkLabelKey: 'linkStore',
  },
  {
    id: 'vigorplus',
    nameKey: 'vigorplusProjectName',
    descriptionKey: 'vigorplusProjectDescription',
    architectureKey: 'vigorplusProjectArchitecture',
    technologies: ['Android', 'Kotlin', 'RTSP', 'VLC'],
    link: 'https://play.google.com/store/apps/details?id=com.jetopto.vigorplus.products&hl=zh_TW',
    linkLabelKey: 'linkStore',
  },
  {
    id: 'assety',
    nameKey: 'assetyProjectName',
    descriptionKey: 'assetyProjectDescription',
    architectureKey: 'assetyProjectArchitecture',
    technologies: ['Android', 'Kotlin', 'SQLCipher', 'Room'],
    link: 'https://play.google.com/store/apps/details?id=chang.sllj.homeassetkeeper',
    linkLabelKey: 'linkStore',
  },
  {
    id: 'lodestar',
    nameKey: 'aiFactoryProjectName',
    descriptionKey: 'aiFactoryProjectDescription',
    architectureKey: 'aiFactoryProjectArchitecture',
    technologies: ['Next.js', 'FastAPI', 'LangGraph', 'AI Agents', 'Jira / GitHub'],
  },
  {
    id: 'jetbook',
    nameKey: 'jetBookProjectName',
    descriptionKey: 'jetBookProjectDescription',
    architectureKey: 'jetBookProjectArchitecture',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'pgvector', 'RAG'],
  },
  {
    id: 'portfolio',
    nameKey: 'portfolioProjectName',
    descriptionKey: 'portfolioProjectDescription',
    architectureKey: 'portfolioProjectArchitecture',
    technologies: ['React', 'Vite', 'TypeScript', 'CI/CD'],
    link: 'https://github.com/SheldonChangL/MyPortfolio',
    linkLabelKey: 'linkSource',
  },
];
