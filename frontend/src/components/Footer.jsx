import './Footer.css';
import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Scale } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profileData } from '../mock';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="portfolio-footer">
      <div className="footer-content">
        <div className="footer-left">
          <p className="footer-author">
            {t.footer.craftedBy} <strong>{t.footer.by}</strong>
          </p>
          <p className="copyright">{t.footer.copyright}</p>
        </div>

        <nav className="footer-links" aria-label="Liens de pied de page">
          <a
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            <Github size={18} aria-hidden="true" />
            <span>{t.footer.githubLabel}</span>
          </a>
          <Link to="/legal" className="footer-link">
            <Scale size={18} aria-hidden="true" />
            <span>{t.footer.legalLabel}</span>
          </Link>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
