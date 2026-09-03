import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSite } from '../context/SiteContext';

const navItems = [
  { hash: '#features', ar: 'المميزات', en: 'Features' },
  { hash: '#how', ar: 'كيف يعمل', en: 'How it Works' },
  { hash: '#integrations', ar: 'التكاملات', en: 'Integrations' },
  { hash: '#pricing', ar: 'الأسعار', en: 'Pricing' },
  { hash: '#faq', ar: 'الأسئلة الشائعة', en: 'FAQs' },
];

export default function Nav() {
  const { t, theme, toggleTheme, toggleLang } = useSite();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [pulse, setPulse] = useState(false);
  const [spin, setSpin] = useState(false);
  const [flip, setFlip] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  const handleTheme = () => {
    setPulse(true);
    setTimeout(() => setPulse(false), 400);
    toggleTheme();
  };

  const handleLang = () => {
    setSpin(true);
    setFlip(true);
    setTimeout(() => setFlip(false), 500);
    setTimeout(() => setSpin(false), 650);
    toggleLang();
  };

  const hrefFor = (hash) => (isHome ? hash : `/${hash}`);

  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`} id="nav">
      <div className="container nav-container">
        <Link to="/" className="brand">
          <img src="/assets/images/yomna-logo.svg" alt="Yomna" className="brand-logo" />
        </Link>
        <ul className={`nav-links${open ? ' open' : ''}`} id="navLinks">
          {navItems.map((item) => (
            <li key={item.hash}>
              <Link to={hrefFor(item.hash)} onClick={closeMenu}>
                {t(item.ar, item.en)}
              </Link>
            </li>
          ))}
        </ul>
        <Link to={hrefFor('#pricing')} className="nav-cta" onClick={closeMenu}>
          <span>{t('احصل على يومنا', 'Get Yomna')}</span>
          <span>{t('←', '→')}</span>
        </Link>
        <div className="nav-toggles">
          <button
            className={`theme-toggle${pulse ? ' pulse' : ''}`}
            type="button"
            data-theme={theme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            onClick={handleTheme}
          >
            <span className="theme-icon-wrap">
              <svg className="icon-sun" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="12" cy="12" r="5"></circle>
                <g className="sun-rays">
                  <line x1="12" y1="1" x2="12" y2="3.5"></line>
                  <line x1="12" y1="20.5" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.94" y2="5.94"></line>
                  <line x1="18.06" y1="18.06" x2="19.78" y2="19.78"></line>
                  <line x1="1" y1="12" x2="3.5" y2="12"></line>
                  <line x1="20.5" y1="12" x2="23" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="5.94" y2="18.06"></line>
                  <line x1="18.06" y1="5.94" x2="19.78" y2="4.22"></line>
                </g>
              </svg>
              <svg className="icon-moon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                <circle className="moon-star moon-star-1" cx="17.5" cy="6.5" r=".6" fill="currentColor" stroke="none"></circle>
                <circle className="moon-star moon-star-2" cx="20" cy="10.5" r=".4" fill="currentColor" stroke="none"></circle>
              </svg>
            </span>
          </button>
          <button
            className={`lang-toggle${spin ? ' spin' : ''}`}
            type="button"
            aria-label={t('Switch to English', 'التبديل إلى العربية')}
            onClick={handleLang}
          >
            <svg className="lang-globe" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="12" cy="12" r="9.2"></circle>
              <line x1="2.8" y1="12" x2="21.2" y2="12"></line>
              <path d="M12 2.8a14 14 0 0 1 3.6 9.2A14 14 0 0 1 12 21.2 14 14 0 0 1 8.4 12 14 14 0 0 1 12 2.8z"></path>
            </svg>
            <span className={`lang-label${flip ? ' flip' : ''}`}>{t('EN', 'AR')}</span>
          </button>
        </div>
        <button
          className="nav-toggle"
          aria-label={t('فتح القائمة', 'Open menu')}
          onClick={() => setOpen((v) => !v)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}
