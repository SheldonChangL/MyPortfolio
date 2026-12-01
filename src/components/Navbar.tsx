import { useTranslation } from 'react-i18next';
import { rememberLanguage } from '../i18n';

const navItems = [
  ['projects', 'projects'],
  ['about', 'about'],
  ['experience', 'experience'],
  ['contact', 'contact'],
];

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const targetLanguage = i18n.resolvedLanguage === 'zh' ? 'en' : 'zh';

  const toggleLanguage = () => {
    void i18n.changeLanguage(targetLanguage);
    rememberLanguage(targetLanguage);
  };

  return (
    <header className="view-header">
      <div className="wrap nav-inner">
        <a href="#hero" className="brand" lang="en">
          Sheldon Chang<span aria-hidden="true">.</span>
        </a>
        <nav aria-label={t('portfolioNavigation')}>
          {navItems.map(([id, label]) => (
            <a key={id} href={`#${id}`}>{t(label)}</a>
          ))}
        </nav>
        <div className="view-actions">
          <button className="mode-link" type="button" lang={targetLanguage === 'zh' ? 'zh-Hant' : 'en'} onClick={toggleLanguage}>
            {targetLanguage === 'zh' ? '繁體中文' : 'English'}
          </button>
          <button className="mode-link print-button" type="button" onClick={() => window.print()}>
            {t('printPortfolio')}
          </button>
        </div>
      </div>
    </header>
  );
}
