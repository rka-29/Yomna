import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { useSite } from '../context/SiteContext';
import { useReveal } from '../hooks/useReveal';
import { FocusIcon, LockIcon, ToolIcon, SproutIcon } from '../components/icons';

const values = [
  {
    Icon: FocusIcon,
    titleAr: 'الوضوح أولاً',
    titleEn: 'Clarity first',
    descAr: 'نصمم كل شاشة لتقليل الفوضى، لا زيادتها.',
    descEn: 'We design every screen to remove noise, not add it.',
  },
  {
    Icon: LockIcon,
    titleAr: 'الخصوصية افتراضيًا',
    titleEn: 'Privacy by default',
    descAr: 'تقويمك ومهامك تبقى لك. ما نبيع بياناتك أبدًا.',
    descEn: "Your calendar and tasks stay yours. We don't sell your data, ever.",
  },
  {
    Icon: ToolIcon,
    titleAr: 'مصنوع بعناية',
    titleEn: 'Built with care',
    descAr: 'فريق صغير يشحن أشياء أقل، لكن متقنة.',
    descEn: 'A small team shipping fewer things, done properly.',
  },
  {
    Icon: SproutIcon,
    titleAr: 'بتطور مستمر',
    titleEn: 'Always improving',
    descAr: 'يومنا في مرحلة ما قبل الإطلاق ويتطور مع مستخدميه.',
    descEn: 'Yomna is pre-launch and evolving with the people who use it.',
  },
];

function ValueCard({ value, index }) {
  const ref = useReveal('translateY(22px)', index * 110);
  const { t } = useSite();
  const { Icon } = value;
  return (
    <div className="contact-info-card" ref={ref}>
      <span className="contact-info-icon">
        <Icon width={20} height={20} />
      </span>
      <h3>{t(value.titleAr, value.titleEn)}</h3>
      <p>{t(value.descAr, value.descEn)}</p>
    </div>
  );
}

export default function About() {
  const { t } = useSite();
  const textRef = useReveal('translateX(-24px)');
  const visualRef = useReveal('translateX(24px)');

  return (
    <>
      <PageHero
        kicker={t('من نحن', 'ABOUT')}
        title={t('الوضوح هو صلب الفكرة.', 'Clarity is the whole point.')}
        subtitle={t(
          'بدأت يومنا من إحباط بسيط: تطبيقات كثيرة وتركيز قليل. فقررنا نبني مكان واحد هادئ ليومك.',
          "Yomna started from a simple frustration: too many apps, not enough focus. So we're building one calm place for your day."
        )}
      />
      <section className="about-mission">
        <div className="container about-mission-grid">
          <div className="about-mission-text" ref={textRef}>
            <span className="kicker">{t('قصتنا', 'OUR STORY')}</span>
            <h2>{t('ليش نبني يومنا', "Why we're building Yomna")}</h2>
            <p>
              {t(
                'أغلب الناس ما يحتاجون تطبيق زيادة، يحتاجون فوضى أقل. التقويم والمهام والملاحظات كل وحدة بمكان، والتنقل بينها هو اللي يقتل التركيز.',
                "Most people don't need another app — they need less noise. Calendars, task managers, and notes live in different places, and switching between them is where focus goes to die."
              )}
            </p>
            <p>
              {t(
                'يومنا يجمع يومك في شاشة وحدة واضحة — عشان التخطيط يصير بدقائق، مو عبء ذهني.',
                'Yomna brings your day into one clear view — so planning takes minutes, not mental overhead.'
              )}
            </p>
          </div>
          <div className="about-mission-visual" ref={visualRef}>
            <img src="/assets/images/feature-4.png" alt="Yomna productivity insights" />
          </div>
        </div>
      </section>
      <section className="about-values">
        <div className="container">
          <div className="section-head">
            <span className="kicker">{t('مبادئنا', 'PRINCIPLES')}</span>
            <h2>{t('كيف نفكر ونبني.', 'How we think and build.')}</h2>
          </div>
          <div className="about-values-grid">
            {values.map((value, index) => (
              <ValueCard value={value} index={index} key={value.titleEn} />
            ))}
          </div>
        </div>
      </section>
      <section className="about-cta">
        <div className="container about-cta-inner">
          <h2>{t('جاهز تخطط يومك بوضوح أكثر؟', 'Ready to plan your day with more clarity?')}</h2>
          <p>{t('انضم لقائمة الانتظار وكن أول من يجرب يومنا.', 'Join the waitlist and be first to try Yomna.')}</p>
          <Link to="/#download" className="btn btn-primary">
            <span>{t('احصل على يومنا', 'Get Yomna')}</span>
            <span>{t('←', '→')}</span>
          </Link>
        </div>
      </section>
    </>
  );
}
