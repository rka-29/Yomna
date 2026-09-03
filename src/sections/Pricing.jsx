import { useSite } from '../context/SiteContext';
import { useReveal } from '../hooks/useReveal';

const plans = [
  {
    key: 'free',
    featured: false,
    nameAr: 'مجانية',
    nameEn: 'Free',
    badge: null,
    price: '$0',
    descAr: 'للبدء',
    descEn: 'For getting started',
    features: [
      ['✓ حساب تقويم واحد', '✓ 1 Calendar Account'],
      ['✓ مهام محلية', '✓ Local Tasks'],
      ['✓ عناصر أساسية', '✓ Basic Widgets'],
      ['✓ لوحة يومية', '✓ Daily Dashboard'],
    ],
  },
  {
    key: 'pro',
    featured: true,
    nameAr: 'احترافية',
    nameEn: 'Pro',
    badgeAr: 'الأكثر شيوعًا',
    badgeEn: 'Most Popular',
    price: '$4.99',
    descAr: 'للمحترفين',
    descEn: 'For professionals',
    features: [
      ['✓ تقاويم غير محدودة', '✓ Unlimited Calendars'],
      ['✓ تكاملات أكثر', '✓ More Integrations'],
      ['✓ عناصر متقدمة', '✓ Advanced Widgets'],
      ['✓ تخطيط يومي بالذكاء الاصطناعي', '✓ AI Daily Planning'],
    ],
  },
  {
    key: 'teams',
    featured: false,
    nameAr: 'الفرق',
    nameEn: 'Teams',
    badge: null,
    price: '$8.99',
    descAr: 'للفرق والشركات',
    descEn: 'For teams & businesses',
    features: [
      ['✓ كل ما في الخطة الاحترافية', '✓ Everything in Pro'],
      ['✓ تعاون الفريق', '✓ Team Collaboration'],
      ['✓ مشاريع مشتركة', '✓ Shared Projects'],
      ['✓ صلاحيات الإدارة', '✓ Admin Controls'],
    ],
  },
];

function PriceCard({ plan, t }) {
  const ref = useReveal();
  return (
    <div className={`price-card${plan.featured ? ' featured-plan' : ''}`} ref={ref}>
      <div className="plan-name-row">
        <span className="plan-name">{t(plan.nameAr, plan.nameEn)}</span>
        {plan.badgeAr && <span className="plan-badge">{t(plan.badgeAr, plan.badgeEn)}</span>}
      </div>
      <div className="plan-price">
        {plan.price}
        <span>{t('/ شهريًا', '/month')}</span>
      </div>
      <div className="plan-desc">{t(plan.descAr, plan.descEn)}</div>
      <ul className="price-list">
        {plan.features.map(([ar, en]) => (
          <li key={en}>
            <span>{t(ar, en)}</span>
          </li>
        ))}
      </ul>
      <a href="#" className="plan-cta">
        {t('ابدأ الآن', 'Get Started')}
      </a>
    </div>
  );
}

export default function Pricing() {
  const { t } = useSite();

  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <div className="section-head">
          <span className="kicker">{t('الأسعار', 'PRICING')}</span>
          <h2>{t('أسعار بسيطة لكل نوع من المنجزين.', 'Simple pricing for every kind of doer.')}</h2>
          <p>{t('اختر الخطة التي تناسب أسلوب عملك ويومك.', 'Choose the plan that fits your workflow and your day.')}</p>
        </div>
        <div className="price-grid">
          {plans.map((plan) => (
            <PriceCard plan={plan} t={t} key={plan.key} />
          ))}
        </div>
      </div>
    </section>
  );
}
