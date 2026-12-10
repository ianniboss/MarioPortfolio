import React from 'react';
import { Link } from 'react-router-dom';
import { Home, FolderKanban } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';

const NotFound = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 flex items-center justify-center pt-28 pb-16 px-6">
        <div className="max-w-xl w-full bg-slate-900/90 border border-slate-700/60 rounded-2xl p-8 md:p-10 text-left shadow-2xl">
          <p className="text-sm font-semibold text-yellow-400 mb-2">{t.notFound.code}</p>
          <h1 className="text-3xl font-bold text-white mb-4">{t.notFound.title}</h1>
          <p className="text-slate-200 leading-relaxed mb-8 max-w-[60ch]">
            {t.notFound.description}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold transition-colors"
            >
              <Home size={18} aria-hidden="true" />
              <span>{t.notFound.backHome}</span>
            </Link>
            <Link
              to="/#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-slate-950 font-semibold transition-colors"
            >
              <FolderKanban size={18} aria-hidden="true" />
              <span>{t.notFound.viewProjects}</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
