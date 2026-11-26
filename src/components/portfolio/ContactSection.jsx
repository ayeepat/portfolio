import { useLang } from '../../lib/LanguageContext';

const contacts = [
  { platform: 'Telegram', handle: '@Kupersmi', url: 'https://t.me/Kupersmi' },
  { platform: 'TikTok', handle: '@kuper639', url: 'https://tiktok.com/@kuper639' },
];

export default function ContactSection() {
  const { t } = useLang();

  return (
    <section className="contact-band section-space" id="contact" aria-labelledby="contact-heading">
      <div className="page-shell contact-layout">
        <h2 className="display-type section-heading" id="contact-heading">{t('На связи', 'Get in touch')}</h2>
        <ul className="contact-list">
          {contacts.map(({ platform, handle, url }) => (
            <li key={platform}>
              <a href={url} target="_blank" rel="noopener noreferrer">
                <span>{platform}</span>
                <span>{handle}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
