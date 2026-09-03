import { useSite } from '../context/SiteContext';

export default function Hero() {
  const { t } = useSite();

  return (
    <header className="hero">
      <div className="hero-light hero-light-left"></div>
      <div className="hero-light hero-light-right"></div>
      <div className="container hero-inner">
        <h1>
          <span>{t('وضوح ليومك.', 'Clarity for your day.')}</span>
          <br />
          <span className="accent">{t('تركيز', 'Focus')}</span>
          <span>{t(' على ما يهم', ' for what matters')}</span>
        </h1>
        <p className="lead">
          {t(
            'يجمع يومنا تقويماتك ومهامك واجتماعاتك ووقت تركيزك في مكان واحد — لتخطط بوضوح وتبقى مركّزًا وتنجز أكثر.',
            'Yomna brings your calendars, tasks, meetings and focus time together — so you can plan clearly, stay focused and get more done.'
          )}
        </p>
        <div className="hero-actions">
          <a href="#pricing" className="btn btn-primary">
            <span>{t('احصل على يومنا', 'Get Yomna')}</span>
            <span>{t('←', '→')}</span>
          </a>
          <a href="#how" className="btn btn-ghost">
            <span>{t('شاهد كيف يعمل', 'See how it works')}</span>
            <span className="play">▶</span>
          </a>
        </div>
        <div className="hero-visual">
          <img src="/assets/images/feature-0.png" alt="Yomna application" className="hero-shot" />
        </div>
      </div>
    </header>
  );
}
