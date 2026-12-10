import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import SkillsSection from '../components/SkillsSection';
import ProjectsSection from '../components/ProjectsSection';
import CvSection from '../components/CvSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

const scrollAndFocusHash = (hash) => {
  if (!hash) return;
  const el = document.querySelector(hash);
  if (!el) return;

  el.scrollIntoView({ behavior: 'smooth', block: hash.startsWith('#skill-') || hash.startsWith('#project-') ? 'center' : 'start' });

  if (hash.startsWith('#skill-') || hash.startsWith('#project-')) {
    el.classList.remove('target-highlight');
    void el.offsetWidth;
    el.classList.add('target-highlight');
    setTimeout(() => el.classList.remove('target-highlight'), 1800);
    el.focus({ preventScroll: true });
  }
};

const Portfolio = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      // Wait one animation frame so layout is painted after route transition
      const rafId = requestAnimationFrame(() => scrollAndFocusHash(location.hash));
      return () => cancelAnimationFrame(rafId);
    }
  }, [location.hash]);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash) {
        scrollAndFocusHash(window.location.hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="portfolio-container">
      <Header />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <SkillsSection />
        <ProjectsSection />
        <CvSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Portfolio;
