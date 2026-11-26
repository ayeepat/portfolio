import { useLang } from '../../lib/LanguageContext';

const events = [
  {
    years: ['До 2018', 'Before 2018'],
    title: ['Школа при посольстве России', 'Russian Embassy School'],
    location: ['Вашингтон, США', 'Washington, D.C., United States'],
  },
  {
    years: ['2018–2020', '2018–2020'],
    title: ['World International School of Sports', 'World International School of Sports'],
    location: ['США', 'United States'],
  },
  {
    years: ['2020', '2020'],
    title: ['Переезд в Россию', 'Moved to Russia'],
    location: ['Шесть месяцев в Сочи во время пандемии', 'Six months in Sochi during the pandemic'],
  },
  {
    years: ['2020–2023', '2020–2023'],
    title: ['Московские школы', 'Moscow schools'],
    location: ['Школы № 1341, № 1770 и № 1253', 'Schools No. 1341, 1770 and 1253'],
  },
];

export default function EducationTimeline() {
  const { t } = useLang();

  return (
    <section className="page-shell education-layout section-space" id="education" aria-labelledby="education-heading">
      <h2 className="display-type section-heading" id="education-heading">{t('Учёба', 'Education')}</h2>
      <ol className="education-list">
        {events.map(({ years, title, location }) => (
          <li key={title[1]}>
            <span className="education-years">{t(years[0], years[1])}</span>
            <h3>{t(title[0], title[1])}</h3>
            <p>{t(location[0], location[1])}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
