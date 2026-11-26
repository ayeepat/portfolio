import { useLang } from '../../lib/LanguageContext';
import FootballModel from './FootballModel';

function RecordStrip() {
  const { t } = useLang();
  const records = [
    ['4×', t('Лучший вратарь', 'Best Goalkeeper')],
    ['2024', t('Зимний чемпион Москвы', 'Moscow Winter Champion')],
    [t('Топ 100', 'Top 100'), t('Бомбардиры PARI, сезон 2025/26', 'PARI scorers, 2025/26 season')],
  ];

  return (
    <ul className="record-strip" aria-label={t('Главные награды', 'Career highlights')}>
      {records.map(([value, label]) => (
        <li key={label}>
          <strong className="display-type">{value}</strong>
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
}

export default function HeroSection() {
  const { t } = useLang();

  return (
    <section className="page-shell cover" id="hero" aria-labelledby="portfolio-title">
      <div className="cover-layout">
        <div className="cover-copy">
          <p className="section-label">{t('Футбольный профиль', 'Player profile')}</p>
          <h1 className="display-type cover-title" id="portfolio-title">
            <span>{t('Александр', 'Alexander')}</span>{' '}
            <span>{t('Куперсмит', 'Coopersmith')}</span>
          </h1>
          <p className="cover-intro">
            {t('Вратарь московской академии «Торпедо».', 'Goalkeeper at Torpedo Moscow Academy.')}
          </p>
          <a href="#career" className="action-link">{t('Спортивная карьера', 'View career')}</a>
        </div>

        <figure className="cover-art">
          <div className="cover-photo">
            <img
              alt={t('Александр бежит к мячу перед воротами', 'Alexander running toward the ball in front of goal')}
              width="1280"
              height="853"
              sizes="(min-width: 88rem) 690px, (min-width: 53rem) 48vw, 91vw"
              srcSet="/images/keeper-cover-640.webp 640w, /images/keeper-cover-800.webp 800w, /images/keeper-cover-1080.webp 1080w, /images/keeper-cover-1280.webp 1280w"
              src="/images/keeper-cover-1280.webp"
            />
          </div>
          <figcaption className="cover-caption">
            <span>PARI Amateur League</span>
          </figcaption>
          <FootballModel />
        </figure>
      </div>

      <RecordStrip />
    </section>
  );
}
