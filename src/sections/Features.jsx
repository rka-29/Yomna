import { useSite } from '../context/SiteContext';
import { useReveal } from '../hooks/useReveal';

const features = [
  {
    img: 'feature-1.png',
    alt: 'Task Management',
    titleAr: 'إدارة المهام',
    titleEn: 'Task Management',
    descAr: 'أنشئ المهام والمهام الفرعية ونظّمها ورتّب أولوياتها وجدولها وأسندها وتابعها.',
    descEn: 'Create, organize, prioritize, schedule, assign, and track tasks and subtasks.',
  },
  {
    img: 'feature-2.png',
    alt: 'Calendar',
    titleAr: 'التقويم',
    titleEn: 'Calendar',
    descAr: 'أدر الفعاليات والاجتماعات والمواعيد النهائية والتذكيرات وجدولك اليومي في مكان واحد.',
    descEn: 'Manage events, meetings, deadlines, reminders, and your daily schedule in one place.',
  },
  {
    img: 'feature-3.png',
    alt: 'Focus',
    titleAr: 'التركيز',
    titleEn: 'Focus',
    descAr: 'استخدم جلسات عمل مركّزة ومؤقتات لتبقى على المسار وتدير وقتك بوعي أكبر.',
    descEn: 'Use focused work sessions and timers to stay on track and manage time more intentionally.',
  },
  {
    img: 'feature-4.png',
    alt: 'Productivity Insights',
    titleAr: 'رؤى الإنتاجية',
    titleEn: 'Productivity Insights',
    descAr: 'افهم تقدمك من خلال معدلات الإنجاز ومقاييس الإنتاجية ونشاط المهام.',
    descEn: 'Understand progress through completion rates, productivity metrics, and task activity.',
  },
];

function FeatureCard({ feature, t }) {
  const ref = useReveal();
  return (
    <div className="feature-card" ref={ref}>
      <div className="feature-visual">
        <img src={`/assets/images/${feature.img}`} alt={feature.alt} />
      </div>
      <span className="f-title">{t(feature.titleAr, feature.titleEn)}</span>
      <p>{t(feature.descAr, feature.descEn)}</p>
    </div>
  );
}

export default function Features() {
  const { t } = useSite();

  return (
    <section className="features" id="features">
      <div className="container">
        <div className="section-head">
          <span className="kicker">{t('المميزات', 'FEATURES')}</span>
          <h2>{t('ميزات صُممت لنجاحك.', 'Features designed for your success.')}</h2>
          <p>{t('استكشف الميزات المصممة لتبقيك منظّمًا ومندمجًا في العمل.', 'Explore the features designed to keep you organized and in flow.')}</p>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <FeatureCard feature={feature} t={t} key={feature.img} />
          ))}
        </div>
      </div>
    </section>
  );
}
