import './HeroSection.css';
import React from 'react';
import { ArrowRight, FileText, MapPin, Mail, Phone } from 'lucide-react';
import { Button } from './ui/button';
import { useLanguage } from '../context/LanguageContext';
import { profileData } from '../mock';

const coreStack = ['Java', 'PHP 8.5', 'Python / FastAPI', 'React', 'SQL / SQLite', 'Docker / Linux', 'Git / Scrum'];

const HeroSection = () => {
  const { t } = useLanguage();

  const scrollTo = (selector) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <div className="hero-card">
          <div className="hero-grid">
            <div className="hero-photo-col">
              <div className="hero-photo-frame">
                <img
                  src="/img/profile.webp"
                  alt={`${t.a11y.portraitAltPrefix} ${t.hero.name}`}
                  className="hero-photo"
                  width="220"
                  height="220"
                />
              </div>
              <p className="hero-location">
                <MapPin size={16} aria-hidden="true" />
                <span>{t.hero.location}</span>
              </p>
              <a href={profileData.phoneHref} className="hero-location hover:text-yellow-400 transition-colors">
                <Phone size={15} aria-hidden="true" />
                <span>{profileData.phone}</span>
              </a>
            </div>

            <div className="hero-info-col">
              <span className="hero-badge">{t.hero.badge}</span>
              <h1 className="hero-name">{t.hero.name}</h1>
              <p className="hero-title">{t.hero.title}</p>
              <p className="hero-tagline">{t.hero.tagline}</p>

              <div className="hero-stack" aria-label={t.hero.stackLabel}>
                {coreStack.map((tech) => (
                  <span key={tech} className="hero-stack-pill">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="hero-buttons">
                <Button
                  className="hero-button primary"
                  onClick={() => scrollTo('#projects')}
                >
                  <span>{t.hero.projectsBtn}</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Button>
                <Button
                  className="hero-button secondary"
                  variant="outline"
                  onClick={() => scrollTo('#cv')}
                >
                  <FileText size={18} aria-hidden="true" />
                  <span>{t.hero.cvBtn}</span>
                </Button>
                <Button
                  className="hero-button ghost-cta"
                  variant="ghost"
                  onClick={() => scrollTo('#contact')}
                >
                  <Mail size={18} aria-hidden="true" />
                  <span>{t.hero.contactBtn}</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
