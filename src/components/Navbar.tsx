import { useEffect, useRef } from 'react';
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
  const menu = useRef<HTMLDetailsElement>(null);
  const menuTrigger = useRef<HTMLElement>(null);

  const closeMobileMenu = () => {
    if (menu.current) menu.current.open = false;
  };

  useEffect(() => {
    const narrow = window.matchMedia('(max-width: 48rem)');
    const closeOutside = (event: PointerEvent) => {
      const disclosure = menu.current;
      if (disclosure?.open && !event.composedPath().includes(disclosure)) closeMobileMenu();
    };
    narrow.addEventListener('change', closeMobileMenu);
    document.addEventListener('pointerdown', closeOutside);
    return () => {
      narrow.removeEventListener('change', closeMobileMenu);
      document.removeEventListener('pointerdown', closeOutside);
    };
  }, []);

  const toggleLanguage = () => {
    void i18n.changeLanguage(targetLanguage);
    rememberLanguage(targetLanguage);
  };

  const chapterLinks = (onSelect?: () => void) => navItems.map(([id, label]) => (
    <a key={id} href={`#${id}`} onClick={onSelect}>{t(label)}</a>
  ));

  return (
    <header className="view-header">
      <div className="wrap nav-inner">
        <a href="#hero" className="brand" lang="en">
          Sheldon Chang<span aria-hidden="true">.</span>
        </a>
        <nav className="desktop-nav" aria-label={t('portfolioNavigation')}>
          {chapterLinks()}
        </nav>
        <div className="view-actions">
          <button className="mode-link" type="button" lang={targetLanguage === 'zh' ? 'zh-Hant' : 'en'} onClick={toggleLanguage}>
            {targetLanguage === 'zh' ? '繁體中文' : 'English'}
          </button>
          <button className="mode-link desktop-print" type="button" onClick={() => window.print()}>
            {t('printPortfolio')}
          </button>
          <details
            className="chapter-menu"
            ref={menu}
            onKeyDown={(event) => {
              if (event.key === 'Escape' && event.currentTarget.open) {
                event.preventDefault();
                closeMobileMenu();
                menuTrigger.current?.focus();
              }
            }}
            onBlur={(event) => {
              if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeMobileMenu();
            }}
          >
            <summary ref={menuTrigger}>{t('chapterMenu')}<span aria-hidden="true" /></summary>
            <div className="chapter-menu-panel">
              <nav aria-label={t('portfolioNavigation')}>{chapterLinks(closeMobileMenu)}</nav>
              <button type="button" className="mode-link" onClick={() => {
                closeMobileMenu();
                menuTrigger.current?.focus();
                window.print();
              }}>
                {t('printPortfolio')}
              </button>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
