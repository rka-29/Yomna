import { useRef, useState } from 'react';
import { useSite } from '../context/SiteContext';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fanCards = [
  { pos: 1, img: '1Dark Mode Yomna_page-0005.jpg', alt: 'Yomna screen 5' },
  { pos: 2, img: '1Dark Mode Yomna_page-0008.jpg', alt: 'Yomna screen 8' },
  { pos: 3, img: '1Dark Mode Yomna_page-0016.jpg', alt: 'Yomna screen 16' },
  { pos: 4, img: '1Dark Mode Yomna_page-0001.jpg', alt: 'Yomna welcome screen' },
  { pos: 5, img: '1Dark Mode Yomna_page-0004.jpg', alt: 'Yomna today dashboard' },
  { pos: 6, img: '1Dark Mode Yomna_page-0012.jpg', alt: 'Yomna productivity insights screen' },
  { pos: 7, img: '1Dark Mode Yomna_page-0019.jpg', alt: 'Yomna screen 19' },
];

export default function GetApp() {
  const { t } = useSite();
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);
  const inputRef = useRef(null);

  const handleJoin = () => {
    const value = email.trim();
    if (!emailPattern.test(value)) {
      inputRef.current?.focus();
      return;
    }
    setEmail('');
    setJoined(true);
    setTimeout(() => setJoined(false), 2500);
  };

  return (
    <section className="app-download" id="download">
      <div className="container">
        <div className="section-head download-head">
          <h2>{t('ابدأ اليوم', 'Get Started Today')}</h2>
        </div>
        <div className="store-links">
          <a href="#" className="store-btn">
            <span className="store-icon"></span>
            <span className="store-label">App Store</span>
            <span className="store-soon">{t('قريبًا', 'Coming Soon')}</span>
          </a>
          <a href="#" className="store-btn">
            <img src="/assets/images/Google-Play-icon-logo.png" alt="" className="store-icon-svg" />
            <span className="store-label">Google Play</span>
            <span className="store-soon">{t('قريبًا', 'Coming Soon')}</span>
          </a>
        </div>
        <div className="waitlist-form">
          <input
            type="email"
            className="waitlist-input"
            ref={inputRef}
            placeholder={t('أدخل بريدك الإلكتروني', 'Enter your email')}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="button" className="waitlist-btn" onClick={handleJoin}>
            <span className="waitlist-icon">✉</span>
            <span>{joined ? t('تم الانضمام ✓', "You're on the list ✓") : t('انضم لقائمة الانتظار', 'Join Waitlist')}</span>
          </button>
        </div>
        <div className="phones-row phones-fan" dir="ltr">
          <div className="download-watermark">{t('يومنا', 'YOMNA')}</div>
          {fanCards.map((card) => (
            <div className={`fan-card-wrap fan-pos-${card.pos}`} key={card.img}>
              <img src={`/assets/images/${encodeURIComponent(card.img)}`} alt={card.alt} className="fan-card" />
              <span className="fan-shine"></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
