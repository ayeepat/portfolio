import { useLang } from '../../lib/LanguageContext';

export default function AboutSection() {
  const { t } = useLang();

  return (
    <section className="page-shell profile-layout section-space" id="about" aria-labelledby="profile-heading">
      <figure className="profile-photo">
        <img
          src="/images/hero-main.jpg"
          alt={t('Александр с кубком в форме «Торпедо»', 'Alexander holding a trophy in his Torpedo kit')}
          width="1022"
          height="1280"
          loading="lazy"
          decoding="async"
        />
        <figcaption className="photo-caption">{t('Александр Куперсмит', 'Alexander Coopersmith')}</figcaption>
      </figure>

      <div className="profile-copy">
        <p className="section-label">{t('Биография', 'Biography')}</p>
        <h2 className="display-type section-heading" id="profile-heading">
          {t('Из Вашингтона в Москву', 'Washington to Moscow')}
        </h2>
        <div className="body-copy">
          <p>
            {t(
              'Александр родился 10 октября 2009 года в Вашингтоне. Учился в школе при посольстве России, а затем в World International School of Sports, где играл в хоккей на позиции нападающего.',
              'Alexander was born in Washington, D.C., on October 10, 2009. He went to the Russian Embassy School and then to the World International School of Sports, where he played ice hockey as a forward.',
            )}
          </p>
          <p>
            {t(
              'В 2020 году семья переехала в Россию. В Москве Александр играл в воротах «Лужников», а затем перешёл в академию «Торпедо». Параллельно окончил музыкальную школу с отличием.',
              'His family moved to Russia in 2020. He played in goal for Luzhniki before joining the Torpedo academy. He also graduated from music school with honors.',
            )}
          </p>
        </div>
        <a className="text-link" href="#education">{t('Где учился', 'Education timeline')}</a>
      </div>
    </section>
  );
}
