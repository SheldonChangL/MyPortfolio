import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import About from './components/About';
import Contact from './components/Contact';
import Experience from './components/Experience';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';

function App() {
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage === 'zh' ? 'zh-Hant' : 'en';

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t('portfolioTitle');
    document.querySelector('meta[name="description"]')?.setAttribute('content', t('metaDescription'));
  }, [language, t]);

  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView();
  }, []);

  useEffect(() => {
    const expandedForPrint = new Set<HTMLDetailsElement>();

    const preparePrint = () => {
      for (const details of document.querySelectorAll<HTMLDetailsElement>('.case-detail:not([open])')) {
        expandedForPrint.add(details);
        details.open = true;
      }
    };
    const restoreScreen = () => {
      for (const details of expandedForPrint) details.open = false;
      expandedForPrint.clear();
    };

    window.addEventListener('beforeprint', preparePrint);
    window.addEventListener('afterprint', restoreScreen);
    return () => {
      window.removeEventListener('beforeprint', preparePrint);
      window.removeEventListener('afterprint', restoreScreen);
      restoreScreen();
    };
  }, []);

  return (
    <>
      <a className="skip" href="#main-content">{t('skipToContent')}</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Projects />
        <About />
        <Experience />
      </main>
      <Contact />
    </>
  );
}

export default App;
