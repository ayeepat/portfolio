import { useLang } from '../../lib/LanguageContext';

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="site-footer">
      <div className="page-shell footer-inner">
        <p>© {new Date().getFullYear()} {t('Александр Куперсмит', 'Alexander Coopersmith')}</p>
        <a href="#hero">{t('В начало', 'Back to top')}</a>
      </div>
    </footer>
  );
}
