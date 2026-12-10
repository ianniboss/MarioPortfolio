import './CvSection.css';
import React, { useState, useEffect, useRef } from 'react';
import { Download, ExternalLink, FileText, PlayCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const CV_FILES = {
  fr: '/cv-resume/Ian_Bin_Syahrul_Azlan_CV_Stage.pdf',
  en: '/cv-resume/Ian_Bin_Syahrul_Azlan_Resume_Stage.pdf'
};

const CV_VIDEO_EMBED_URL = 'https://www.youtube-nocookie.com/embed/SEN-tH9Ldgs?rel=0';
const CV_VIDEO_WATCH_URL = 'https://youtu.be/SEN-tH9Ldgs';
const TAB_ORDER = ['fr', 'en'];

const CvSection = () => {
  const { t, language } = useLanguage();
  const [selectedDoc, setSelectedDoc] = useState(language === 'en' ? 'en' : 'fr');
  const tabRefs = useRef({});

  useEffect(() => {
    setSelectedDoc(language === 'en' ? 'en' : 'fr');
  }, [language]);

  const activeFile = CV_FILES[selectedDoc];

  const handleTabKeyDown = (e, currentKey) => {
    const idx = TAB_ORDER.indexOf(currentKey);
    let nextKey = null;

    if (e.key === 'ArrowRight') {
      nextKey = TAB_ORDER[(idx + 1) % TAB_ORDER.length];
    } else if (e.key === 'ArrowLeft') {
      nextKey = TAB_ORDER[(idx - 1 + TAB_ORDER.length) % TAB_ORDER.length];
    } else if (e.key === 'Home') {
      nextKey = TAB_ORDER[0];
    } else if (e.key === 'End') {
      nextKey = TAB_ORDER[TAB_ORDER.length - 1];
    }

    if (nextKey) {
      e.preventDefault();
      setSelectedDoc(nextKey);
      tabRefs.current[nextKey]?.focus();
    }
  };

  return (
    <section id="cv" className="cv-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">{t.cv.title}</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">{t.cv.subtitle}</p>
        </div>

        <div className="cv-layout">
          <div className="cv-sidebar">
            <h3 className="cv-sidebar-title">{t.cv.highlightsTitle}</h3>
            <dl className="cv-highlights-list">
              {t.cv.highlights.map((item) => (
                <div key={item.label} className="cv-highlight-item">
                  <dt className="cv-highlight-label">{item.label}</dt>
                  <dd className="cv-highlight-value">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="cv-download-group">
              <a
                href={CV_FILES.fr}
                download="CV_FR_Ian_Bin_Syahrul_Azlan.pdf"
                className="cv-btn cv-btn-primary"
              >
                <Download size={18} aria-hidden="true" />
                <span>{t.cv.downloadFr}</span>
              </a>

              <a
                href={CV_FILES.en}
                download="CV_EN_Ian_Bin_Syahrul_Azlan.pdf"
                className="cv-btn cv-btn-secondary"
              >
                <Download size={18} aria-hidden="true" />
                <span>{t.cv.downloadEn}</span>
              </a>

              <a
                href={activeFile}
                target="_blank"
                rel="noopener noreferrer"
                className="cv-btn cv-btn-ghost"
              >
                <ExternalLink size={17} aria-hidden="true" />
                <span>{t.cv.openNewTab}</span>
              </a>
            </div>
          </div>

          <div className="cv-viewer-card">
            <div className="cv-viewer-toolbar">
              <div className="cv-doc-tabs" role="tablist" aria-label={t.a11y.cvVersionLabel}>
                <button
                  ref={(el) => { tabRefs.current.fr = el; }}
                  id="cv-tab-fr"
                  type="button"
                  role="tab"
                  aria-selected={selectedDoc === 'fr'}
                  aria-controls="cv-tabpanel"
                  tabIndex={selectedDoc === 'fr' ? 0 : -1}
                  className={`cv-doc-tab ${selectedDoc === 'fr' ? 'active' : ''}`}
                  onClick={() => setSelectedDoc('fr')}
                  onKeyDown={(e) => handleTabKeyDown(e, 'fr')}
                >
                  <FileText size={16} aria-hidden="true" />
                  <span>{t.cv.frenchTab}</span>
                </button>
                <button
                  ref={(el) => { tabRefs.current.en = el; }}
                  id="cv-tab-en"
                  type="button"
                  role="tab"
                  aria-selected={selectedDoc === 'en'}
                  aria-controls="cv-tabpanel"
                  tabIndex={selectedDoc === 'en' ? 0 : -1}
                  className={`cv-doc-tab ${selectedDoc === 'en' ? 'active' : ''}`}
                  onClick={() => setSelectedDoc('en')}
                  onKeyDown={(e) => handleTabKeyDown(e, 'en')}
                >
                  <FileText size={16} aria-hidden="true" />
                  <span>{t.cv.englishTab}</span>
                </button>
              </div>
            </div>

            <div
              id="cv-tabpanel"
              role="tabpanel"
              aria-labelledby={selectedDoc === 'fr' ? 'cv-tab-fr' : 'cv-tab-en'}
              className="cv-iframe-wrapper"
            >
              <object
                data={`${activeFile}#view=FitH`}
                type="application/pdf"
                className="cv-pdf-object"
                aria-label={selectedDoc === 'fr' ? t.cv.frenchTab : t.cv.englishTab}
              >
                <div className="cv-fallback">
                  <p>{t.cv.fallbackText}</p>
                  <a
                    href={activeFile}
                    download
                    className="cv-btn cv-btn-primary"
                  >
                    <Download size={18} aria-hidden="true" />
                    <span>{selectedDoc === 'fr' ? t.cv.downloadFr : t.cv.downloadEn}</span>
                  </a>
                </div>
              </object>
            </div>
          </div>
        </div>

        <article className="cv-video-card" aria-labelledby="cv-video-heading">
          <div className="cv-video-header">
            <div className="cv-video-heading-group">
              <div className="cv-video-icon" aria-hidden="true">
                <PlayCircle size={22} />
              </div>
              <div>
                <h3 id="cv-video-heading" className="cv-video-title">
                  {t.cv.videoTitle}
                </h3>
                <p className="cv-video-subtitle">{t.cv.videoSubtitle}</p>
              </div>
            </div>

            <a
              href={CV_VIDEO_WATCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cv-btn cv-btn-ghost cv-video-external-link"
            >
              <ExternalLink size={16} aria-hidden="true" />
              <span>{t.cv.watchOnYoutube}</span>
            </a>
          </div>

          <div className="cv-video-frame-wrapper">
            <iframe
              src={CV_VIDEO_EMBED_URL}
              title={t.cv.videoTitle}
              className="cv-video-iframe"
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </article>
      </div>
    </section>
  );
};

export default CvSection;
