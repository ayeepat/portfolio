import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLang } from '../../lib/LanguageContext';

const sections = [
  ['about', 'Профиль', 'Profile'],
  ['career', 'Карьера', 'Career'],
  ['achievements', 'Награды', 'Honors'],
  ['music', 'Музыка', 'Music'],
  ['education', 'Учёба', 'Education'],
  ['gallery', 'Фото', 'Photos'],
];

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const menu = useRef(null);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)');
    const closeOnDesktop = (event) => {
      if (event.matches) setMenuOpen(false);
    };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  useEffect(() => {
    if (menuOpen) menu.current?.querySelector('a')?.focus();
  }, [menuOpen]);

  function closeOnEscape(event) {
    if (menuOpen && event.key === 'Escape') {
      setMenuOpen(false);
      menuButton.current?.focus();
    }
  }

  return (
    <header className="masthead" onKeyDown={closeOnEscape}>
      <div className="page-shell masthead-inner">
        <a className="wordmark" href="#hero" onClick={() => setMenuOpen(false)}>
          <span className="wordmark-monogram" aria-hidden="true">AC</span>
          <span className="wordmark-name">
            {t('Александр', 'Alexander')}<br />{t('Куперсмит', 'Coopersmith')}
          </span>
        </a>

        <nav
          ref={menu}
          id="portfolio-navigation"
          className={menuOpen ? 'site-nav is-open' : 'site-nav'}
          aria-label={t('Разделы портфолио', 'Portfolio sections')}
        >
          {sections.map(([id, ru, en]) => (
            <a key={id} href={'#' + id} onClick={() => setMenuOpen(false)}>{t(ru, en)}</a>
          ))}
          <a className="mobile-contact" href="#contact" onClick={() => setMenuOpen(false)}>
            {t('Контакты', 'Contact')}
          </a>
        </nav>

        <div className="masthead-actions">
          <div className="language-switch" role="group" aria-label={t('Язык сайта', 'Site language')}>
            <button type="button" lang="ru" aria-label="Русский" aria-pressed={lang === 'ru'} onClick={() => setLang('ru')}>RU</button>
            <button type="button" lang="en" aria-label="English" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
          </div>
          <a className="header-contact" href="#contact">{t('Контакты', 'Contact')}</a>
          <button
            ref={menuButton}
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="portfolio-navigation"
            aria-label={menuOpen ? t('Закрыть меню', 'Close menu') : t('Открыть меню', 'Open menu')}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
