import { useLang } from '../../lib/LanguageContext';

export default function MusicSection() {
  const { t } = useLang();

  return (
    <section className="music-band" id="music" aria-labelledby="music-heading">
      <div className="page-shell music-layout">
        <div className="music-copy">
          <p className="section-label">{t('За пределами поля', 'Off the pitch')}</p>
          <h2 className="display-type section-heading" id="music-heading">
            {t('Классическая музыка', 'Classical music')}
          </h2>
          <p className="body-copy">
            {t(
              'Александр окончил музыкальную школу с красным дипломом и побеждал на международных конкурсах.',
              'Alexander graduated from music school with honors and has won international music competitions.',
            )}
          </p>
        </div>
        <figure className="music-photo">
          <img
            width="862"
            height="1396"
            alt={t('Александр с красным дипломом музыкальной школы', 'Alexander with his red music school diploma')}
            loading="lazy"
            decoding="async"
            src="/images/music-diploma.webp"
          />
          <figcaption className="photo-caption">{t('Выпуск из музыкальной школы', 'Music school graduation')}</figcaption>
        </figure>
      </div>
    </section>
  );
}
