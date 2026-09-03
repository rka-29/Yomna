import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { useSite } from '../context/SiteContext';

const blocks = [
  {
    titleAr: 'مقدمة',
    titleEn: 'Introduction',
    bodyAr:
      'نحن في يومنا نأخذ خصوصيتك على محمل الجد. توضح هذه السياسة نوع المعلومات التي نجمعها، كيف نستخدمها، وكيف نحميها عند استخدامك لتطبيقنا وموقعنا.',
    bodyEn:
      'At Yomna, we take your privacy seriously. This policy explains what information we collect, how we use it, and how we protect it when you use our app and website.',
  },
  {
    titleAr: 'المعلومات التي نجمعها',
    titleEn: 'Information We Collect',
    bodyAr:
      'نجمع المعلومات التي تزودنا بها مباشرة، مثل اسمك وبريدك الإلكتروني عند إنشاء حساب أو الانضمام لقائمة الانتظار، بالإضافة إلى بيانات الاستخدام مثل المهام والتقويمات التي تضيفها داخل التطبيق لتقديم الخدمة.',
    bodyEn:
      'We collect information you provide directly, such as your name and email when creating an account or joining the waitlist, as well as usage data like tasks and calendars you add within the app to deliver the service.',
  },
  {
    titleAr: 'كيف نستخدم معلوماتك',
    titleEn: 'How We Use Your Information',
    bodyAr:
      'نستخدم بياناتك لتشغيل وتحسين يومنا، إرسال تحديثات مهمة عن حسابك، والرد على استفساراتك. لا نبيع بياناتك الشخصية لأي طرف ثالث.',
    bodyEn:
      'We use your data to operate and improve Yomna, send you important updates about your account, and respond to your inquiries. We do not sell your personal data to any third party.',
  },
  {
    titleAr: 'أمن البيانات',
    titleEn: 'Data Security',
    bodyAr:
      'نطبق إجراءات أمنية معقولة لحماية معلوماتك من الوصول أو الاستخدام أو الإفصاح غير المصرح به. مع ذلك، لا توجد طريقة نقل عبر الإنترنت آمنة بنسبة 100%.',
    bodyEn:
      'We apply reasonable security measures to protect your information from unauthorized access, use, or disclosure. However, no method of transmission over the internet is 100% secure.',
  },
  {
    titleAr: 'حقوقك',
    titleEn: 'Your Rights',
    bodyAr: 'يمكنك طلب الوصول إلى بياناتك أو تصحيحها أو حذفها في أي وقت. للقيام بذلك، تواصل معنا عبر صفحة التواصل.',
    bodyEn: 'You can request access to, correction of, or deletion of your data at any time. To do so, reach out to us through our contact page.',
  },
  {
    titleAr: 'التغييرات على هذه السياسة',
    titleEn: 'Changes to This Policy',
    bodyAr: 'قد نحدّث سياسة الخصوصية هذه من وقت لآخر. سننشر أي تغييرات على هذه الصفحة مع تحديث تاريخ آخر تعديل.',
    bodyEn: 'We may update this privacy policy from time to time. Any changes will be posted on this page along with an updated revision date.',
  },
];

export default function Privacy() {
  const { t } = useSite();

  return (
    <>
      <PageHero
        kicker={t('قانوني', 'LEGAL')}
        title={t('سياسة الخصوصية', 'Privacy Policy')}
        subtitle={t('آخر تحديث: يناير 2026', 'Last updated: January 2026')}
      />
      <main className="policy">
        <div className="container policy-container">
          {blocks.map((block) => (
            <section className="policy-block" key={block.titleEn}>
              <h2>{t(block.titleAr, block.titleEn)}</h2>
              <p>{t(block.bodyAr, block.bodyEn)}</p>
            </section>
          ))}
          <section className="policy-block">
            <h2>{t('تواصل معنا', 'Contact Us')}</h2>
            <p>{t('لأي استفسار بخصوص هذه السياسة، تفضل بزيارة', 'For any questions about this policy, please visit our')}</p>
            <Link to="/contact" className="policy-link">
              {t('صفحة تواصل معنا', 'Contact page')}
            </Link>
          </section>
        </div>
      </main>
    </>
  );
}
