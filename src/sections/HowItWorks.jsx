import { useSite } from '../context/SiteContext';
import { useReveal } from '../hooks/useReveal';

const steps = [
  {
    num: 1,
    img: 'feature-5.png',
    alt: 'Download App',
    titleAr: 'تنزيل التطبيق',
    titleEn: 'Download App',
    descAr: 'احصل على يومنا من App Store أو Google Play.',
    descEn: 'Get Yomna from the App Store or Play Store.',
    visualClass: '',
  },
  {
    num: 2,
    img: 'feature-6.png',
    alt: 'Set Up Your Account',
    titleAr: 'إعداد حسابك',
    titleEn: 'Set Up Your Account',
    descAr: 'أنشئ حسابك واربطه بتقاويمك الخارجية.',
    descEn: 'Create your account and connect with external calendars.',
    visualClass: '',
  },
  {
    num: 3,
    img: 'feature-7.png',
    alt: 'Connect Your Tools',
    titleAr: 'اربط أدواتك',
    titleEn: 'Connect Your Tools',
    descAr: 'زامن تقاويمك ومهامك في مكان واحد.',
    descEn: 'Sync your calendars and tasks in one place.',
    visualClass: 'tl-visual-zoom tl-visual-step3',
  },
  {
    num: 4,
    img: 'feature-8.png',
    alt: 'Get to Work',
    titleAr: 'ابدأ العمل',
    titleEn: 'Get to Work',
    descAr: 'نظّم مهامك، تابع تقدمك، وأنجز أكثر.',
    descEn: 'Organize your tasks, track progress, and achieve more.',
    visualClass: 'tl-visual-zoom',
  },
];

function TimelineItem({ step, t }) {
  const ref = useReveal();
  return (
    <div className="tl-item" ref={ref}>
      <div className="tl-num">{step.num}</div>
      <div className="tl-card">
        <div className={`tl-visual${step.visualClass ? ` ${step.visualClass}` : ''}`}>
          <img src={`/assets/images/${step.img}`} alt={step.alt} />
        </div>
        <div className="tl-text">
          <span className="tl-title">{t(step.titleAr, step.titleEn)}</span>
          <p>{t(step.descAr, step.descEn)}</p>
        </div>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  const { t } = useSite();

  return (
    <section className="how" id="how">
      <div className="container">
        <div className="how-layout">
          <div className="how-intro">
            <span className="kicker">{t('كيف يعمل', 'HOW IT WORKS')}</span>
            <h2>{t('ابدأ في 4 خطوات بسيطة.', 'Get started in 4 simple steps.')}</h2>
            <p>{t('جرّب مزايا يومنا في خطوات منظمة وسريعة.', 'Experience the Yomna advantage in just a few organized and quick steps.')}</p>
          </div>
          <div className="timeline">
            {steps.map((step) => (
              <TimelineItem step={step} t={t} key={step.num} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
