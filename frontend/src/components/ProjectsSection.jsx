import './ProjectsSection.css';
import React, { lazy, Suspense, useState, useEffect } from 'react';
import { projectsData, skillsData, otherGithubProjects, profileData } from '../mock';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ExternalLink, Code, Play, Lock, ArrowUpLeft, Github } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ProjectDetailsDialog = lazy(() => import('./ProjectDetailsDialog'));

const highlightElement = (selector, updateHash = true) => {
  const el = document.querySelector(selector);
  if (!el) return;
  if (updateHash && window.location.hash !== selector) {
    window.history.pushState(null, '', selector);
  }
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.classList.remove('target-highlight');
  // Force reflow so animation replays on repeated clicks
  void el.offsetWidth;
  el.classList.add('target-highlight');
  el.focus({ preventScroll: true });
  setTimeout(() => el.classList.remove('target-highlight'), 1800);
};

const ProjectCard = ({ project, translatedProject, t, language, onOpenDetails, onNavigateSkill, openUrl }) => {
  const demoUrl = project.demo || project.link;
  const sourceUrl = project.source || project.link;

  return (
    <Card id={`project-${project.id}`} tabIndex={-1} className="project-card">
      <div className="project-image-container">
        <img
          src={project.image}
          alt={`${t.a11y.projectImageAltPrefix} ${translatedProject.title}`}
          className="project-image"
          loading="lazy"
          decoding="async"
        />
        <span className="project-year-badge">{project.year}</span>
      </div>

      <div className="project-content">
        <div className="project-header">
          <h3 className="project-title">{translatedProject.title}</h3>
          <span className="project-category">{translatedProject.category}</span>
        </div>

        <p className="project-description">{translatedProject.summary}</p>

        <div className="project-tech" aria-label={t.projects.labels.techStack}>
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-badge">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-competencies">
          <span className="project-competencies-label">
            {t.projects.competenciesLabel}{language === 'fr' ? ' :' : ':'}
          </span>
          <div className="project-competencies-list">
            {project.competencies?.map((compId) => {
              const comp = t.skills.items.find((s) => s.id === compId);
              if (!comp) return null;
              return (
                <a
                  key={compId}
                  href={`#skill-${compId}`}
                  onClick={(e) => onNavigateSkill(e, compId)}
                  className="competency-link-tag"
                >
                  <ArrowUpLeft size={13} aria-hidden="true" />
                  <span>{comp.shortLabel}</span>
                </a>
              );
            })}
          </div>
        </div>

        <div className="project-actions">
          <Button
            type="button"
            className="project-btn details-btn"
            onClick={() => onOpenDetails(project.id)}
          >
            <ExternalLink size={16} aria-hidden="true" />
            <span>{t.projects.viewDetails}</span>
          </Button>

          {demoUrl ? (
            <Button
              type="button"
              className="project-btn source-btn"
              variant="outline"
              onClick={(e) => openUrl(e, demoUrl)}
            >
              <Play size={15} aria-hidden="true" />
              <span>{t.projects.liveDemo}</span>
            </Button>
          ) : sourceUrl ? (
            <Button
              type="button"
              className="project-btn source-btn"
              variant="outline"
              onClick={(e) => openUrl(e, sourceUrl)}
            >
              <Code size={15} aria-hidden="true" />
              <span>{t.projects.source}</span>
            </Button>
          ) : (
            <Button
              type="button"
              className="project-btn source-btn"
              variant="outline"
              disabled
            >
              <Lock size={15} aria-hidden="true" />
              <span>{t.projects.sourceUnavailable}</span>
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
};

const ProjectsSection = () => {
  const { t, language } = useLanguage();
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [activeFilter, setActiveFilter] = useState(null);

  useEffect(() => {
    const handleNavigateToProject = (e) => {
      const { projectId, openModal } = e.detail || {};
      if (!projectId) return;
      setActiveFilter(null);
      // Wait for React state flush if a filter was active before scrolling & focusing
      requestAnimationFrame(() => {
        highlightElement(`#project-${projectId}`);
        if (openModal) {
          setSelectedProjectId(projectId);
        }
      });
    };

    window.addEventListener('navigateToProject', handleNavigateToProject);
    return () => window.removeEventListener('navigateToProject', handleNavigateToProject);
  }, []);

  const handleNavigateSkill = (e, compId) => {
    e.preventDefault();
    e.stopPropagation();
    highlightElement(`#skill-${compId}`);
  };

  const openUrl = (e, url) => {
    e.stopPropagation();
    if (!url) return;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const filteredProjects = activeFilter
    ? projectsData.filter((p) => p.competencies?.includes(activeFilter))
    : projectsData;

  const selectedProject = selectedProjectId
    ? projectsData.find((p) => p.id === selectedProjectId)
    : null;
  const selectedTranslated = selectedProject
    ? t.projects.itemsById[selectedProject.id]
    : null;

  return (
    <section id="projects" className="projects-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">{t.projects.title}</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">{t.projects.subtitle}</p>
        </div>

        <div className="projects-filter-bar" role="group" aria-label={t.a11y.filterProjectsLabel}>
          <button
            type="button"
            className={`filter-pill ${activeFilter === null ? 'active' : ''}`}
            aria-pressed={activeFilter === null}
            onClick={() => setActiveFilter(null)}
          >
            {t.projects.filterAll} ({projectsData.length})
          </button>
          {skillsData.map((skill) => {
            const label = t.skills.items.find((s) => s.id === skill.id)?.shortLabel;
            const count = projectsData.filter((p) => p.competencies?.includes(skill.id)).length;
            return (
              <button
                key={skill.id}
                type="button"
                className={`filter-pill ${activeFilter === skill.id ? 'active' : ''}`}
                aria-pressed={activeFilter === skill.id}
                onClick={() => setActiveFilter(skill.id)}
              >
                {label} ({count})
              </button>
            );
          })}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => {
            const translatedProject = t.projects.itemsById[project.id];
            if (!translatedProject) return null;
            return (
              <ProjectCard
                key={project.id}
                project={project}
                translatedProject={translatedProject}
                t={t}
                language={language}
                onOpenDetails={setSelectedProjectId}
                onNavigateSkill={handleNavigateSkill}
                openUrl={openUrl}
              />
            );
          })}
        </div>

        <div className="other-github-block">
          <div className="other-github-header">
            <div>
              <h3 className="other-github-title">{t.projects.otherGithubTitle}</h3>
              <p className="other-github-subtitle">{t.projects.otherGithubSubtitle}</p>
            </div>
            <a
              href={`${profileData.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="other-github-all-link"
            >
              <Github size={17} aria-hidden="true" />
              <span>{t.projects.viewAllGithub}</span>
            </a>
          </div>

          <div className="other-github-grid">
            {otherGithubProjects.map((repo) => (
              <div key={repo.id} className="other-github-card">
                <h4 className="other-github-name">
                  {language === 'fr' ? repo.nameFr : repo.nameEn}
                </h4>
                <p className="other-github-desc">
                  {language === 'fr' ? repo.descFr : repo.descEn}
                </p>
                <div className="other-github-tech">
                  {repo.tech.map((item) => (
                    <span key={item} className="tech-badge">{item}</span>
                  ))}
                </div>
                <div className="other-github-links">
                  <a
                    href={repo.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="other-github-action"
                  >
                    <Code size={15} aria-hidden="true" />
                    <span>{t.projects.source}</span>
                  </a>
                  {repo.demo && (
                    <a
                      href={repo.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="other-github-action demo"
                    >
                      <Play size={14} aria-hidden="true" />
                      <span>{t.projects.liveDemo}</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedProject && selectedTranslated && (
        <Suspense fallback={null}>
          <ProjectDetailsDialog
            closeDialog={() => setSelectedProjectId(null)}
            language={language}
            openUrl={openUrl}
            onNavigateSkill={(compId) => {
              setSelectedProjectId(null);
              setTimeout(() => highlightElement(`#skill-${compId}`), 150);
            }}
            selectedProject={selectedProject}
            selectedTranslated={selectedTranslated}
            t={t}
          />
        </Suspense>
      )}
    </section>
  );
};

export default ProjectsSection;
