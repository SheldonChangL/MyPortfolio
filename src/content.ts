export interface PortfolioProject {
  id: string;
  nameKey: string;
  descriptionKey: string;
  architectureKey?: string;
  technologies: string[];
  link: string;
  featured?: boolean;
  visual: 'automotive' | 'pipeline' | 'knowledge' | 'product' | 'systems' | 'data';
}

export const contact = {
  email: 'ebscream4me@gmail.com',
  // Phone intentionally not rendered: 0905-560-308
};

export const promotionDate = '2026-07';

export const featuredProjects: PortfolioProject[] = [
  {
    id: 'automotive-experience',
    nameKey: 'bentleyProjectName',
    descriptionKey: 'bentleyProjectDescription',
    architectureKey: 'bentleyProjectArchitecture',
    technologies: ['Angular', 'Node.js', 'Yocto Linux', 'WebSocket', 'MCU'],
    link: 'https://www.whichcar.com.au/news/bentley-rear-seats-entertainment-system',
    featured: true,
    visual: 'automotive',
  },
  {
    id: 'ai-delivery-systems',
    nameKey: 'aiFactoryProjectName',
    descriptionKey: 'aiFactoryProjectDescription',
    architectureKey: 'aiFactoryProjectArchitecture',
    technologies: ['Next.js', 'FastAPI', 'LangGraph', 'AI Agents', 'Jira / GitHub'],
    link: 'https://github.com/SheldonChangL/ai-requirements-factory',
    featured: true,
    visual: 'pipeline',
  },
  {
    id: 'knowledge-platform',
    nameKey: 'jetBookProjectName',
    descriptionKey: 'jetBookProjectDescription',
    architectureKey: 'jetBookProjectArchitecture',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'pgvector', 'RAG'],
    link: 'https://github.com/SheldonChangL/JetBook',
    featured: true,
    visual: 'knowledge',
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
    visual: 'product',
  },
  {
    id: 'vigorplus',
    nameKey: 'vigorplusProjectName',
    descriptionKey: 'vigorplusProjectDescription',
    architectureKey: 'vigorplusProjectArchitecture',
    technologies: ['Android', 'Kotlin', 'RTSP', 'VLC'],
    link: 'https://play.google.com/store/apps/details?id=com.jetopto.vigorplus.products&hl=zh_TW',
    visual: 'automotive',
  },
  {
    id: 'assety',
    nameKey: 'assetyProjectName',
    descriptionKey: 'assetyProjectDescription',
    architectureKey: 'assetyProjectArchitecture',
    technologies: ['Android', 'Kotlin', 'SQLCipher', 'Room'],
    link: 'https://play.google.com/store/apps/details?id=chang.sllj.homeassetkeeper',
    visual: 'product',
  },
  {
    id: 'self-kvm',
    nameKey: 'selfKvmProjectName',
    descriptionKey: 'selfKvmProjectDescription',
    technologies: ['Rust', 'Tauri', 'TCP / TLS', 'TypeScript'],
    link: 'https://github.com/SheldonChangL/Self-KVM',
    visual: 'systems',
  },
  {
    id: 'stock-tracker',
    nameKey: 'stockTrackerProjectName',
    descriptionKey: 'stockTrackerProjectDescription',
    technologies: ['Python', 'SQLite', 'Textual', 'Multi-source Data'],
    link: 'https://github.com/SheldonChangL/StockTracker',
    visual: 'data',
  },
  {
    id: 'edge-ai-map',
    nameKey: 'edgeAiProjectName',
    descriptionKey: 'edgeAiProjectDescription',
    technologies: ['TypeScript', 'Edge AI', 'Automotive', 'Research'],
    link: 'https://github.com/SheldonChangL/edge-ai-automotive-product-map',
    visual: 'automotive',
  },
  {
    id: 'portfolio',
    nameKey: 'portfolioProjectName',
    descriptionKey: 'portfolioProjectDescription',
    architectureKey: 'portfolioProjectArchitecture',
    technologies: ['React', 'Vite', 'TypeScript', 'CI/CD'],
    link: 'https://github.com/SheldonChangL/MyPortfolio',
    visual: 'systems',
  },
];
