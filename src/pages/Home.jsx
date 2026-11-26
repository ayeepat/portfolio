import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLang } from '../lib/LanguageContext';
import Navbar from '../components/portfolio/Navbar';
import HeroSection from '../components/portfolio/HeroSection';
import AboutSection from '../components/portfolio/AboutSection';
import EducationTimeline from '../components/portfolio/EducationTimeline';
import CareerSection from '../components/portfolio/CareerSection';
import AchievementsSection from '../components/portfolio/AchievementsSection';
import MusicSection from '../components/portfolio/MusicSection';
import GallerySection from '../components/portfolio/GallerySection';
import ContactSection from '../components/portfolio/ContactSection';
import Footer from '../components/portfolio/Footer';

export default function Home() {
  const { t } = useLang();
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <div className="portfolio" id="top">
      <a className="skip-link" href="#main-content">{t('К содержанию', 'Skip to content')}</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <AboutSection />
        <CareerSection />
        <AchievementsSection />
        <MusicSection />
        <EducationTimeline />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
