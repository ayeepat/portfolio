import { useLang } from '../../lib/LanguageContext';

const results = [
  ['2025/26', ['Топ-100 бомбардиров', 'Top 100 scorers'], ['PARI Amateur League, около 3 000 игроков', 'PARI Amateur League, around 3,000 players']],
  ['2024', ['Зимний чемпион Москвы', 'Moscow Winter Champion'], ['1-я лига, 2009 г. р.', '1st League, 2009 age group']],
  ['2024', ['Бронзовый призёр', 'Bronze medalist'], ['4-я лига, 2009 г. р.', '4th League, 2009 age group']],
  ['2024', ['Победитель турнира', 'Tournament winner'], ['Всемирный день футбола', 'World Football Day']],
  ['2024', ['Чемпион по паделу', 'Padel champion'], ['Рейтинг 2,91', 'Rating 2.91']],
  ['2024', ['Серебро «Лужников»', 'Luzhniki silver']],
  ['2023', ['Чемпион Москвы', 'Moscow Champion'], ['4-я лига, 2006 г. р.', '4th League, 2006 age group']],
  ['2018', ['Чемпион по сноуборду', 'Snowboard champion']],
];

export default function AchievementsSection() {
  const { t } = useLang();

  return (
    <section className="page-shell honors-layout section-space" id="achievements" aria-labelledby="honors-heading">
      <div className="honors-feature">
        <h2 className="display-type section-heading" id="honors-heading">{t('Награды', 'Honors')}</h2>
        <figure>
          <img
            alt={t('Александр с наградой MVP Любительской лиги PARI', 'Alexander holding a PARI Amateur League MVP award')}
            width="1280"
            height="853"
            loading="lazy"
            decoding="async"
            src="/images/hero.jpg"
          />
          <figcaption className="photo-caption">MVP · PARI Amateur League</figcaption>
        </figure>
      </div>
      <ul className="result-list">
        {results.map(([year, title, details]) => (
          <li key={title[1]}>
            <span className="result-year">{year}</span>
            <div>
              <h3>{t(title[0], title[1])}</h3>
              {details && <p>{t(details[0], details[1])}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
