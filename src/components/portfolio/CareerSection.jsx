import { useLang } from '../../lib/LanguageContext';

const teams = [
  {
    years: ['С 2024', 'Since 2024'],
    name: ['Академия «Торпедо»', 'Torpedo Moscow Academy'],
    role: ['Вратарь · Футбол', 'Goalkeeper · Football'],
    location: ['Москва', 'Moscow'],
  },
  {
    years: ['2023–2024', '2023–2024'],
    name: ['ПФК «Лужники»', 'PFC Luzhniki'],
    role: ['Вратарь · Футбол', 'Goalkeeper · Football'],
    location: ['Москва', 'Moscow'],
  },
  {
    years: ['2018–2020', '2018–2020'],
    name: ['World International School of Sports', 'World International School of Sports'],
    role: ['Нападающий · Хоккей', 'Forward · Ice hockey'],
    location: ['США', 'United States'],
  },
];

export default function CareerSection() {
  const { t } = useLang();

  return (
    <section className="career-band section-space" id="career" aria-labelledby="career-heading">
      <div className="page-shell career-layout">
        <div className="career-copy">
          <h2 className="display-type section-heading" id="career-heading">{t('Клубы и команды', 'Teams & clubs')}</h2>
          <ol className="team-list">
            {teams.map(({ years, name, role, location }) => (
              <li key={name[1]}>
                <span className="team-years">{t(years[0], years[1])}</span>
                <div>
                  <h3>{t(name[0], name[1])}</h3>
                  <p>{t(role[0], role[1])} <span aria-hidden="true">/</span> {t(location[0], location[1])}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <figure className="career-photo">
          <img
            alt={t('Александр ловит мяч в прыжке рядом с воротами', 'Alexander jumps to catch the ball beside the goal')}
            width="1280"
            height="853"
            loading="lazy"
            decoding="async"
            src="/images/ingame-8.jpg"
          />
          <figcaption className="photo-caption">PARI Amateur League</figcaption>
        </figure>
      </div>
    </section>
  );
}
