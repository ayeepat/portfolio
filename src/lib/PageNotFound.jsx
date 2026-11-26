import { Link } from 'react-router-dom';
import { useLang } from './LanguageContext';

export default function PageNotFound() {
  const { t } = useLang();

  return (
    <main className="portfolio missing-page">
      <div className="page-shell">
        <p className="section-label">404</p>
        <h1 className="display-type">{t('Страница не найдена', 'Page not found')}</h1>
        <Link to="/" className="action-link">{t('На главную', 'Back to the portfolio')}</Link>
      </div>
    </main>
  );
}
