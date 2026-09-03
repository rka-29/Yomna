import { useRef, useState } from 'react';
import { useSite } from '../context/SiteContext';

const faqs = [
  {
    qAr: 'هل بياناتي آمنة مع يومنا؟',
    qEn: 'Is my data safe with Yomna?',
    aAr: 'نعم. بياناتك مشفّرة أثناء النقل وأثناء التخزين، ولا تتم مشاركتها مع أي جهة خارجية أبدًا.',
    aEn: "Yes. Your data is encrypted in transit and at rest, and it's never shared with third parties.",
  },
  {
    qAr: 'هل يمكنني ربط تقويمي الحالي بيومنا؟',
    qEn: 'Can I connect my existing calendar to Yomna?',
    aAr: 'نعم. يمكن ربط تقويم جوجل وآوتلوك وتقويم آبل مع يومنا.',
    aEn: 'Yes. Google Calendar, Outlook and Apple Calendar can be connected with Yomna.',
  },
  {
    qAr: 'هل يمكنني ربط مهامي من تطبيقات أخرى؟',
    qEn: 'Can I connect my tasks from other apps?',
    aAr: 'نعم. استورد مهامك من الأدوات التي تستخدمها بالفعل واجمع كل شيء في عرض يومي واحد.',
    aEn: 'Yes. Import tasks from the tools you already use and bring everything into one daily view.',
  },
  {
    qAr: 'هل يمكنني استخدام يومنا دون ربط تطبيقات أخرى؟',
    qEn: 'Can I use Yomna without connecting other apps?',
    aAr: 'نعم. يعمل يومنا أيضًا كمخطط مستقل بحد ذاته.',
    aEn: 'Yes. Yomna can also work as a standalone planner.',
  },
  {
    qAr: 'كيف يساعدني يومنا على البقاء مركّزًا؟',
    qEn: 'How does Yomna help me stay focused?',
    aAr: 'تساعد فترات التركيز على حماية وقت العمل المهم وتنظيم بقية يومك حوله.',
    aEn: 'Focus blocks help protect time for important work and organize the rest of your day around it.',
  },
  {
    qAr: 'ماذا يمكنني أن أضيف إلى المهمة؟',
    qEn: 'What can I add to a task?',
    aAr: 'يمكنك إضافة موعد نهائي، تذكيرات، ملاحظات، مهام فرعية، ومرفقات لكل مهمة.',
    aEn: 'You can add a due date, reminders, notes, subtasks, and attachments to each task.',
  },
  {
    qAr: 'هل يمكنني إدارة كل شيء من مكان واحد؟',
    qEn: 'Can I manage everything from one place?',
    aAr: 'نعم. يجمع يومنا مهامك وتقويمك وأدوات التركيز في لوحة يومية واحدة.',
    aEn: 'Yes. Yomna brings your tasks, calendar, and focus tools together in a single daily view.',
  },
];

function FaqItem({ item, isOpen, onToggle, t }) {
  const answerRef = useRef(null);

  return (
    <div className={`faq-item${isOpen ? ' open' : ''}`}>
      <button className="faq-q" onClick={onToggle}>
        <span>{t(item.qAr, item.qEn)}</span>
        <span className="chev">↓</span>
      </button>
      <div
        className="faq-a"
        ref={answerRef}
        style={{ maxHeight: isOpen ? `${answerRef.current?.scrollHeight ?? 0}px` : undefined }}
      >
        <p>{t(item.aAr, item.aEn)}</p>
      </div>
    </div>
  );
}

export default function Faq() {
  const { t } = useSite();
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="faq" id="faq">
      <div className="container">
        <div className="section-head">
          <span className="kicker">{t('الأسئلة الشائعة', 'FAQs')}</span>
          <h2>{t('كل ما تحتاج معرفته عن يومنا', 'Everything you need to know about Yomna')}</h2>
        </div>
        <div className="faq-list">
          {faqs.map((item, index) => (
            <FaqItem
              item={item}
              t={t}
              key={item.qEn}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex((current) => (current === index ? null : index))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
