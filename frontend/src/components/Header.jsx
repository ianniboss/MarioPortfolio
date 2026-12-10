import './Header.css';
import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Languages } from 'lucide-react';
import { Button } from './ui/button';
import { useLanguage } from '../context/LanguageContext';
import MushroomIcon from './icons/MushroomIcon';

const Header = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const mobileMenuBtnRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      if (location.pathname !== '/') return;
      const sections = ['#home', '#skills', '#projects', '#cv', '#contact'];
      const scrollPos = window.scrollY + 140;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.querySelector(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        mobileMenuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const navItems = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.skills, href: '#skills' },
    { label: t.nav.projects, href: '#projects' },
    { label: t.nav.cv, href: '#cv' },
    { label: t.nav.contact, href: '#contact' }
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (location.pathname !== '/') {
      navigate(`/${href}`);
      return;
    }

    const element = document.querySelector(href);
    if (element) {
      if (window.location.hash !== href) {
        window.history.pushState(null, '', href);
      }
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(href);
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection('#home');
  };

  return (
    <header className={`portfolio-header ${scrolled ? 'scrolled' : ''}`}>
      <a href="#main-content" className="skip-link">
        {t.a11y.skipToContent}
      </a>

      <div className="header-container">
        <a
          href="/#home"
          className="header-logo"
          onClick={handleLogoClick}
          aria-label={t.a11y.logoHomeLabel}
        >
          <MushroomIcon size={26} variant="red" className="mushroom-icon" />
          <span className="logo-text">Ian Bin Syahrul Azlan</span>
        </a>

        <nav className="desktop-nav" aria-label={t.a11y.primaryNav}>
          {navItems.map((item) => {
            const isActive = location.pathname === '/' && activeSection === item.href;
            return (
              <a
                key={item.href}
                href={`/${item.href}`}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`nav-link ${isActive ? 'active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="header-actions">
          <Button
            variant="ghost"
            size="sm"
            className="language-toggle"
            onClick={toggleLanguage}
            aria-label={language === 'fr' ? 'Switch to English' : 'Passer en français'}
          >
            <Languages size={18} aria-hidden="true" />
            <span className="lang-text">{language === 'fr' ? 'EN' : 'FR'}</span>
          </Button>

          <Button
            ref={mobileMenuBtnRef}
            variant="ghost"
            size="icon"
            className="mobile-menu-button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
          >
            {mobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav id="mobile-nav" className="mobile-nav" aria-label={t.a11y.mobileNav}>
          {navItems.map((item) => {
            const isActive = location.pathname === '/' && activeSection === item.href;
            return (
              <a
                key={item.href}
                href={`/${item.href}`}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
};

export default Header;
