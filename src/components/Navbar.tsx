import { LanguageIcon } from '@heroicons/react/24/outline';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

interface NavbarProps {
  isScrolled: boolean;
  activeSection: string;
}

const navItems = [
  { href: '#projects', id: 'projects', labelKey: 'selectedWork' },
  { href: '#experience', id: 'experience', labelKey: 'experience' },
  { href: '#about', id: 'about', labelKey: 'about' },
  { href: '#contact', id: 'contact', labelKey: 'contact' },
];

const Navbar = ({ isScrolled, activeSection }: NavbarProps) => {
  const { t, i18n } = useTranslation();
  const isChinese = i18n.resolvedLanguage === 'zh';

  useEffect(() => {
    document.documentElement.lang = isChinese ? 'zh-Hant' : 'en';
  }, [isChinese]);

  const toggleLanguage = () => {
    void i18n.changeLanguage(isChinese ? 'en' : 'zh');
  };

  return (
    <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
      <a href="#hero" className="wordmark" aria-label={`${t('name')} — home`}>
        <span className="wordmark-mark" aria-hidden="true">SC</span>
        <span className="wordmark-copy">WLC / 2026</span>
      </a>

      <nav className="desktop-nav" aria-label="Primary navigation">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={item.href}
            aria-current={activeSection === item.id ? 'location' : undefined}
          >
            {t(item.labelKey)}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <button
          aria-label={`Change language to ${isChinese ? 'English' : '中文'}`}
          className="language-toggle"
          type="button"
          onClick={toggleLanguage}
        >
          <LanguageIcon aria-hidden="true" />
        </button>
        <details className="mobile-menu">
          <summary>Index</summary>
          <nav aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a key={item.id} href={item.href}>{t(item.labelKey)}</a>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
};

export default Navbar;
