import { useEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useLang } from '../../lib/LanguageContext';

const photographs = [
  ['ingame-3.jpg', 'К мячу', 'Chasing the ball', 'Александр бежит за мячом вдоль ворот', 'Alexander chasing the ball along the goal line'],
  ['ingame-5.jpg', 'На поле', 'On the pitch', 'Александр на поле в бело-фиолетовой форме', 'Alexander on the pitch in a purple and white kit'],
  ['gallery-6.jpg', 'Падел', 'Padel', 'Александр с ракеткой на синем корте', 'Alexander with a racket on a blue court'],
  ['ingame-8.jpg', 'В прыжке', 'A high catch', 'Александр ловит мяч высоко над головой', 'Alexander catches the ball above his head'],
  ['music-diploma.webp', 'Выпускной', 'Music school graduation', 'Александр с дипломом перед воздушными шарами', 'Alexander holding his diploma in front of balloons', '50% 36%'],
  ['ingame-4.jpg', 'Перед ударом', 'Ready to kick', 'Александр в чёрной форме перед оранжевым мячом', 'Alexander in black kit ready to kick an orange ball', '50% 28%'],
  ['ingame-1.jpg', 'На воротах', 'In goal', 'Александр в стойке вратаря', 'Alexander in a goalkeeper stance'],
  ['ingame-2.jpg', 'У ворот', 'By the net', 'Александр в перчатках рядом с мячом и сеткой ворот', 'Alexander wearing gloves beside the ball and the goal net'],
  ['ingame-6.jpg', 'Матч', 'Match day', 'Александр бежит в фиолетовой форме', 'Alexander running in a purple kit'],
  ['gallery-1.jpg', 'Вне поля', 'Off the pitch', 'Александр возле витрины', 'Alexander standing by a display'],
  ['gallery-3.jpg', 'На встрече', 'At an event', 'Александр и гость на фоне стенда', 'Alexander and a guest standing in front of a display'],
  ['gallery-2.jpg', 'С другом', 'With a friend', 'Двое друзей позируют для селфи', 'Two friends pose for a selfie'],
  ['gallery-5.jpg', 'Снимок из жизни', 'Candid', 'Александр улыбается и держит синюю упаковку', 'Alexander smiling and holding a blue packet'],
  ['gallery-7.jpg', 'Из фотоальбома', 'From the camera roll', 'Селфи снизу в комнате с люстрой', 'A low-angle selfie below a chandelier'],
  ['gallery-8.jpg', 'Школьный костюм', 'School costume', 'Александр в шапке и галстуке в форме морковки', 'Alexander wearing a carrot-shaped hat and tie'],
];

const previewCount = 6;

export default function GallerySection() {
  const { t } = useLang();
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState(null);
  const opener = useRef(null);
  const firstRevealedPhoto = useRef(null);
  const visiblePhotos = showAll ? photographs : photographs.slice(0, previewCount);
  const activePhoto = selected === null ? null : photographs[selected];

  useEffect(() => {
    if (showAll) firstRevealedPhoto.current?.focus();
  }, [showAll]);

  function step(direction) {
    setSelected((current) => (current + direction + photographs.length) % photographs.length);
  }

  function handlePhotoKeys(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  return (
    <section className="gallery-band section-space" id="gallery" aria-labelledby="gallery-heading">
      <div className="page-shell">
        <h2 className="display-type section-heading" id="gallery-heading">{t('Фотоальбом', 'Photo album')}</h2>
        <div className="gallery-grid">
          {visiblePhotos.map(([file, titleRu, titleEn, altRu, altEn, crop], index) => (
            <button
              type="button"
              className="photo-tile"
              key={file}
              ref={index === previewCount ? firstRevealedPhoto : undefined}
              onClick={(event) => {
                opener.current = event.currentTarget;
                setSelected(index);
              }}
              aria-label={t('Открыть фото «' + titleRu + '»', 'Open photo: ' + titleEn)}
            >
              <span className="photo-tile-image">
                <img
                  loading="lazy"
                  decoding="async"
                  alt={t(altRu, altEn)}
                  style={{ objectPosition: crop }}
                  src={'/images/' + file}
                />
                <span className="photo-expand" aria-hidden="true"><Maximize2 size={16} /></span>
              </span>
              <span className="photo-caption">{t(titleRu, titleEn)}</span>
            </button>
          ))}
        </div>
        {!showAll && (
          <button type="button" className="action-link action-link-outline gallery-more" onClick={() => setShowAll(true)}>
            {t('Все фото', 'All photos')} ({photographs.length})
          </button>
        )}
      </div>

      <Dialog.Root open={activePhoto !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        {activePhoto && (
          <Dialog.Portal>
            <Dialog.Overlay className="gallery-overlay" />
            <Dialog.Content
              className="gallery-dialog"
              aria-describedby={undefined}
              onKeyDown={handlePhotoKeys}
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                opener.current?.focus();
              }}
            >
              <div className="gallery-dialog-bar">
                <Dialog.Title>{t('Фотоальбом', 'Photo album')}</Dialog.Title>
                <Dialog.Close className="gallery-dialog-control" aria-label={t('Закрыть фото', 'Close photo')}>
                  <X size={23} aria-hidden="true" />
                </Dialog.Close>
              </div>
              <div className="gallery-dialog-image">
                <img src={'/images/' + activePhoto[0]} alt={t(activePhoto[3], activePhoto[4])} />
              </div>
              <div className="gallery-dialog-bar gallery-dialog-footer">
                <p aria-live="polite">{t(activePhoto[1], activePhoto[2])} <span>{selected + 1} / {photographs.length}</span></p>
                <div className="gallery-dialog-actions">
                  <button type="button" className="gallery-dialog-control" onClick={() => step(-1)} aria-label={t('Предыдущее фото', 'Previous photo')}>
                    <ChevronLeft size={22} aria-hidden="true" />
                  </button>
                  <button type="button" className="gallery-dialog-control" onClick={() => step(1)} aria-label={t('Следующее фото', 'Next photo')}>
                    <ChevronRight size={22} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </Dialog.Root>
    </section>
  );
}
