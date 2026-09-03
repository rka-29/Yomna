import PageHero from '../components/PageHero';
import { useSite } from '../context/SiteContext';
import { useReveal } from '../hooks/useReveal';
import { FocusIcon, TeamIcon, SproutIcon, MailboxIcon } from '../components/icons';

const values = [
  {
    Icon: FocusIcon,
    titleAr: 'نبني ببساطة',
    titleEn: 'We build with focus',
    descAr: 'نفضل الحل الواضح على الحل المعقّد، ونشحن أشياء قليلة لكن متقنة.',
    descEn: 'We prefer the clear solution over the clever one, and ship few things done well.',
  },
  {
    Icon: TeamIcon,
    titleAr: 'فريق صغير ومباشر',
    titleEn: 'Small and direct team',
    descAr: 'ما فيه طبقات كثيرة بين الفكرة والتنفيذ. كل عضو يشوف أثر شغله بسرعة.',
    descEn: "There aren't many layers between an idea and shipping it. Everyone sees the impact of their work quickly.",
  },
  {
    Icon: SproutIcon,
    titleAr: 'مرحلة مبكرة',
    titleEn: 'Early stage',
    descAr: 'يومنا لسه بمرحلة ما قبل الإطلاق، فمن ينضم الحين يشارك في تشكيل المنتج من جذوره.',
    descEn: 'Yomna is still pre-launch, so early people help shape the product from the ground up.',
  },
];

function ValueCard({ value, index }) {
  const { t } = useSite();
  const ref = useReveal('translateY(22px)', index * 120);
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

export default function Careers() {
  const { t } = useSite();
  const emptyRef = useReveal('translateY(22px)', 360);

  return (
    <>
      <PageHero
        kicker={t('الوظائف', 'CAREERS')}
        title={t('ابنِ يومنا معنا', 'Build Yomna with us')}
        subtitle={t(
          'فريق صغير يبني أداة يستخدمها بنفسه كل يوم. إذا هذا يشدك، تابعنا.',
          'A small team building a tool we use ourselves every day. If that excites you, keep an eye here.'
        )}
      />
      <main className="careers">
        <div className="container">
          <div className="careers-values">
            {values.map((value, index) => (
              <ValueCard value={value} index={index} key={value.titleEn} />
            ))}
          </div>
          <div className="careers-empty" ref={emptyRef}>
            <span className="careers-empty-icon">
              <MailboxIcon width={26} height={26} />
            </span>
            <h2>{t('لا توجد وظائف مفتوحة حاليًا', 'No open positions right now')}</h2>
            <p>
              {t(
                'نحن ما زلنا فريق صغير، بس نحب نسمع من الأشخاص المهتمين لأي فرص مستقبلية. راسلنا سيرتك الذاتية وخلها عندنا.',
                "We're still a small team, but we'd love to hear from people interested in future opportunities. Send us your resume and we'll keep it on file."
              )}
            </p>
            <a href="mailto:careers@yomna.app" className="contact-submit careers-cta">
              {t('راسلنا سيرتك الذاتية', 'Send us your resume')}
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
