import './CvSection.css';
import React, { useState } from 'react';
import { Download, ExternalLink, FileText } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const CV_FILES = {
  fr: '/cv-resume/Ian_Bin_Syahrul_Azlan_CV_Stage.pdf',
  en: '/cv-resume/Ian_Bin_Syahrul_Azlan_Resume_Stage.pdf'
};

const CvSection = () => {
  const { t, language } = useLanguage();
  const [selectedDoc, setSelectedDoc] = useState(language === 'en' ? 'en' : 'fr');

  const activeFile = CV_FILES[selectedDoc];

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
              <div className="cv-doc-tabs" role="tablist" aria-label="Version du CV">
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedDoc === 'fr'}
                  className={`cv-doc-tab ${selectedDoc === 'fr' ? 'active' : ''}`}
                  onClick={() => setSelectedDoc('fr')}
                >
                  <FileText size={16} aria-hidden="true" />
                  <span>{t.cv.frenchTab}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedDoc === 'en'}
                  className={`cv-doc-tab ${selectedDoc === 'en' ? 'active' : ''}`}
                  onClick={() => setSelectedDoc('en')}
                >
                  <FileText size={16} aria-hidden="true" />
                  <span>{t.cv.englishTab}</span>
                </button>
              </div>
            </div>

            <div className="cv-iframe-wrapper">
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
      </div>
    </section>
  );
};

export default CvSection;
