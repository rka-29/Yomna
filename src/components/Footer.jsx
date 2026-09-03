import { Link, useLocation } from 'react-router-dom';
import { useSite } from '../context/SiteContext';

export default function Footer() {
  const { t } = useSite();
  const location = useLocation();
  const isHome = location.pathname === '/';
  const howHref = isHome ? '#how' : '/#how';
  const faqHref = isHome ? '#faq' : '/#faq';

  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand">
              <img src="/assets/images/yomna-logo.svg" alt="Yomna" className="footer-logo" />
            </Link>
            <p>
              {t(
                'يجمع يومنا تقويماتك ومهامك ووقت تركيزك في مكان واحد، ليكون ليومك شكل تثق به.',
                'Yomna brings your calendars, tasks and focus time together, so your day has a shape you can trust.'
              )}
            </p>
          </div>
          <div className="footer-col">
            <h4>{t('حول', 'About')}</h4>
            <ul>
              <li>
                <Link to="/about">{t('من نحن', 'About')}</Link>
              </li>
              <li>
                <Link to={howHref}>{t('كيف يعمل', 'How it Works')}</Link>
              </li>
              <li>
                <Link to="/careers">{t('الوظائف', 'Careers')}</Link>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>{t('تواصل', 'Contact')}</h4>
            <ul>
              <li>
                <Link to="/contact">{t('تواصل معنا', 'Contact')}</Link>
              </li>
              <li>
                <Link to={faqHref}>{t('الأسئلة الشائعة', 'FAQs')}</Link>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>{t('قانوني', 'Legal')}</h4>
            <ul>
              <li>
                <Link to="/terms">{t('الشروط', 'Terms')}</Link>
              </li>
              <li>
                <Link to="/privacy">{t('الخصوصية', 'Privacy')}</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>{t('© 2026 يومنا. جميع الحقوق محفوظة.', '© 2026 Yomna. All rights reserved.')}</span>
          <a href="#" className="footer-social" aria-label="Instagram">
            <span className="social-icon"></span>
          </a>
        </div>
      </div>
    </footer>
  );
}
