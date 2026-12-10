import React, { Suspense, lazy } from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const SkillsSection = lazy(() => import('../components/SkillsSection'));
const ProjectsSection = lazy(() => import('../components/ProjectsSection'));
const CvSection = lazy(() => import('../components/CvSection'));
const ContactSection = lazy(() => import('../components/ContactSection'));

const Portfolio = () => {
  return (
    <div className="portfolio-container">
      <Header />
      <main>
        <HeroSection />
        <Suspense fallback={<LoadingSpinner />}>
          <SkillsSection />
          <ProjectsSection />
          <CvSection />
          <ContactSection />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

export default Portfolio;
