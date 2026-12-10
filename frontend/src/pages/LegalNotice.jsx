import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';

const LegalNotice = () => {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 pt-28 pb-16 px-6">
        <div className="max-w-3xl mx-auto bg-slate-900/90 border border-slate-700/60 rounded-2xl p-8 md:p-10 text-left shadow-2xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-yellow-400 hover:text-yellow-300 mb-6"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>{t.legal.backHome}</span>
          </Link>

          <h1 className="text-3xl font-bold text-white mb-6">{t.legal.title}</h1>

          <div className="space-y-6">
            {t.legal.sections.map((section) => (
              <section key={section.heading} className="p-0">
                <h2 className="text-xl font-semibold text-yellow-400 mb-2">
                  {section.heading}
                </h2>
                <p className="text-slate-200 leading-relaxed max-w-[68ch]">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LegalNotice;
