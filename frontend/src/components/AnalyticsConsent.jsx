import React, { useEffect, useState } from 'react';
import { hasAnalyticsConfig, loadAnalytics } from '../lib/analytics';
import { useLanguage } from '../context/LanguageContext';

const STORAGE_KEY = 'portfolio_analytics_consent';

const AnalyticsConsent = () => {
  const { t } = useLanguage();
  const [consent, setConsent] = useState(() => {
    if (typeof window === 'undefined') return 'unset';
    return localStorage.getItem(STORAGE_KEY) || 'unset';
  });

  useEffect(() => {
    if (consent === 'accepted') {
      loadAnalytics().catch(() => {
        // Analytics should never block the portfolio experience.
      });
    }
  }, [consent]);

  const updateConsent = (value) => {
    localStorage.setItem(STORAGE_KEY, value);
    setConsent(value);
  };

  if (!hasAnalyticsConfig || consent !== 'unset') {
    return null;
  }

  return (
    <div className="analytics-consent" role="region" aria-label={t.analytics.regionLabel}>
      <div>
        <p className="analytics-consent-title">{t.analytics.title}</p>
        <p className="analytics-consent-copy">{t.analytics.copy}</p>
      </div>
      <div className="analytics-consent-actions">
        <button type="button" className="analytics-consent-button secondary" onClick={() => updateConsent('declined')}>
          {t.analytics.decline}
        </button>
        <button type="button" className="analytics-consent-button primary" onClick={() => updateConsent('accepted')}>
          {t.analytics.accept}
        </button>
      </div>
    </div>
  );
};

export default AnalyticsConsent;
