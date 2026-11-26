import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './lib/LanguageContext';
import PageNotFound from './lib/PageNotFound';
import Home from './pages/Home';
import './components/portfolio/portfolio.css';

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
