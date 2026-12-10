import React, { Suspense, lazy } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Portfolio from './pages/Portfolio';
import LegalNotice from './pages/LegalNotice';
import NotFound from './pages/NotFound';
import { LanguageProvider } from './context/LanguageContext';
import AnalyticsConsent from './components/AnalyticsConsent';

const HeroBackground3D = lazy(() => import('./components/HeroBackground3D'));

function App() {
  return (
    <LanguageProvider>
      <div className="App app-wrapper">
        <Suspense fallback={null}>
          <HeroBackground3D />
        </Suspense>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Portfolio />} />
            <Route path="/legal" element={<LegalNotice />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        <AnalyticsConsent />
      </div>
    </LanguageProvider>
  );
}

export default App;
