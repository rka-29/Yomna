import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { useSite } from '../context/SiteContext';

const blocks = [
  {
    titleAr: 'قبول الشروط',
    titleEn: 'Acceptance of Terms',
    bodyAr:
      'باستخدامك تطبيق أو موقع يومنا فإنك توافق على الالتزام بهذه الشروط. إذا كنت لا توافق عليها، الرجاء عدم استخدام الخدمة.',
    bodyEn: 'By using the Yomna app or website, you agree to be bound by these terms. If you do not agree, please do not use the service.',
  },
  {
    titleAr: 'استخدام الخدمة',
    titleEn: 'Use of the Service',
    bodyAr:
      'يومنا مخصص لمساعدتك على تنظيم تقويمك ومهامك ووقت تركيزك. توافق على استخدام الخدمة فقط للأغراض المشروعة وبما يتوافق مع هذه الشروط.',
    bodyEn:
      'Yomna is designed to help you organize your calendar, tasks, and focus time. You agree to use the service only for lawful purposes and in accordance with these terms.',
  },
  {
    titleAr: 'حساب المستخدم',
    titleEn: 'User Accounts',
    bodyAr:
      'أنت مسؤول عن الحفاظ على سرية بيانات حسابك وعن جميع الأنشطة التي تحدث تحت حسابك. أخبرنا فورًا إذا لاحظت أي استخدام غير مصرح به.',
    bodyEn:
      'You are responsible for keeping your account credentials confidential and for all activity under your account. Notify us immediately if you notice any unauthorized use.',
  },
  {
    titleAr: 'الاستخدام المقبول',
    titleEn: 'Acceptable Use',
    bodyAr:
      'لا يجوز لك استخدام يومنا لأي غرض غير قانوني، أو محاولة الوصول غير المصرح به لأنظمتنا، أو إزعاج مستخدمين آخرين، أو إساءة استخدام الخدمة بأي شكل يضر بها أو بالمستخدمين الآخرين.',
    bodyEn:
      'You may not use Yomna for any unlawful purpose, attempt unauthorized access to our systems, disrupt other users, or misuse the service in any way that harms it or other users.',
  },
  {
    titleAr: 'الملكية الفكرية',
    titleEn: 'Intellectual Property',
    bodyAr:
      'جميع الحقوق والعلامات التجارية والمحتوى المتعلق بيومنا مملوكة لنا. لا يمنحك استخدامك للخدمة أي حق في نسخ أو تعديل أو إعادة توزيع هذا المحتوى دون إذن كتابي.',
    bodyEn:
      'All rights, trademarks, and content related to Yomna are owned by us. Your use of the service does not grant you any right to copy, modify, or redistribute this content without written permission.',
  },
  {
    titleAr: 'حدود المسؤولية',
    titleEn: 'Limitation of Liability',
    bodyAr:
      'نقدم يومنا كما هو دون أي ضمانات. لسنا مسؤولين عن أي أضرار غير مباشرة أو عرضية تنتج عن استخدامك للخدمة، إلى أقصى حد يسمح به القانون.',
    bodyEn:
      'Yomna is provided as-is, without warranties of any kind. We are not liable for any indirect or incidental damages arising from your use of the service, to the fullest extent permitted by law.',
  },
  {
    titleAr: 'إنهاء الحساب',
    titleEn: 'Termination',
    bodyAr:
      'يمكننا تعليق أو إنهاء وصولك إلى يومنا في أي وقت إذا خالفت هذه الشروط. يمكنك أيضًا إيقاف استخدام الخدمة وحذف حسابك في أي وقت.',
    bodyEn:
      'We may suspend or terminate your access to Yomna at any time if you violate these terms. You may also stop using the service and delete your account at any time.',
  },
  {
    titleAr: 'التغييرات على الشروط',
    titleEn: 'Changes to These Terms',
    bodyAr: 'قد نحدّث هذه الشروط من وقت لآخر. استمرارك في استخدام يومنا بعد نشر أي تغييرات يعني موافقتك على الشروط المحدثة.',
    bodyEn: 'We may update these terms from time to time. Continued use of Yomna after changes are posted means you accept the updated terms.',
  },
];

export default function Terms() {
  const { t } = useSite();

  return (
    <>
      <PageHero
        kicker={t('قانوني', 'LEGAL')}
        title={t('الشروط والأحكام', 'Terms of Service')}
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
            <p>{t('لأي سؤال بخصوص هذه الشروط، تفضل بزيارة', 'For any questions about these terms, please visit our')}</p>
            <Link to="/contact" className="policy-link">
              {t('صفحة تواصل معنا', 'Contact page')}
            </Link>
          </section>
        </div>
      </main>
    </>
  );
}
