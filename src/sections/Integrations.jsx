import { useSite } from '../context/SiteContext';
import { useIntegrationsReveal } from '../hooks/useReveal';

const integrations = [
  { img: 'feature-9.png', alt: 'Notion', label: 'Notion', className: '' },
  { img: 'feature-10.webp', alt: 'Apple Calendar', labelAr: 'تقويم آبل', labelEn: 'Apple Calendar', className: '' },
  { img: 'feature-11.png', alt: 'Google Calendar', labelAr: 'تقويم جوجل', labelEn: 'Google Calendar', className: '' },
  { img: 'feature-12.png', alt: 'Trello', label: 'Trello', className: '' },
  { img: 'feature-13.png', alt: 'Outlook', label: 'Outlook', className: 'soon' },
];

export default function Integrations() {
  const { t } = useSite();
  const ref = useIntegrationsReveal();

  return (
    <section className="integrations" ref={ref} id="integrations">
      <div className="container">
        <div className="section-head integration-head">
          <span className="kicker">{t('التكاملات', 'INTEGRATIONS')}</span>
          <h2>{t('يعمل مع الأدوات التي تستخدمها بالفعل.', 'Works with the tools you already use.')}</h2>
        </div>
        <div className="integ-row">
          {integrations.map((item) => (
            <div className={`integ-card${item.className ? ` ${item.className}` : ''}`} key={item.img}>
              <div className="ic-box">
                <img src={`/assets/images/${item.img}`} alt={item.alt} />
              </div>
              <span>{item.label ?? t(item.labelAr, item.labelEn)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
