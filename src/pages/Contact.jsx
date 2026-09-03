import { useState } from 'react';
import PageHero from '../components/PageHero';
import { useSite } from '../context/SiteContext';

export default function Contact() {
  const { t } = useSite();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setSent(false), 2500);
  };

  return (
    <>
      <PageHero
        kicker={t('تواصل معنا', 'GET IN TOUCH')}
        title={t('نحب نسمع منك', 'Contact Us')}
        subtitle={t('عندك سؤال أو اقتراح؟ فريق يومنا جاهز يساعدك.', 'Have a question or feedback? The Yomna team is here to help.')}
      />
      <main className="contact">
        <div className="container contact-grid">
          <div className="contact-info">
            <div className="contact-info-card">
              <span className="contact-info-icon">✉</span>
              <h3>{t('راسلنا', 'Email us')}</h3>
              <p>{t('لأي استفسار عام أو دعم فني.', 'For any general question or support.')}</p>
              <a href="mailto:hello@yomna.app">hello@yomna.app</a>
            </div>
            <div className="contact-info-card">
              <span className="contact-info-icon">💬</span>
              <h3>{t('تابعنا', 'Follow us')}</h3>
              <p>{t('آخر الأخبار والتحديثات على صفحاتنا.', 'Latest news and updates on our socials.')}</p>
              <a href="#">{t('انستقرام', 'Instagram')}</a>
            </div>
            <div className="contact-info-card">
              <span className="contact-info-icon">⏱</span>
              <h3>{t('وقت الرد', 'Response time')}</h3>
              <p>{t('نرد عادةً خلال يوم إلى يومي عمل.', 'We usually reply within 1–2 business days.')}</p>
            </div>
          </div>
          <div className="contact-form-wrap">
            <div className="contact-form">
              <div className="contact-field">
                <label>{t('الاسم', 'Name')}</label>
                <input
                  type="text"
                  placeholder={t('اسمك الكامل', 'Your full name')}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="contact-field">
                <label>{t('البريد الإلكتروني', 'Email')}</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="contact-field">
                <label>{t('الرسالة', 'Message')}</label>
                <textarea
                  rows={5}
                  placeholder={t('اكتب رسالتك هنا...', 'Write your message here...')}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                ></textarea>
              </div>
              <button type="button" className="contact-submit" onClick={handleSubmit}>
                <span>{sent ? t('تم الإرسال ✓', 'Message Sent ✓') : t('إرسال الرسالة', 'Send Message')}</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
