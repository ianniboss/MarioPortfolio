import './ProjectsSection.css';
import React, { lazy, Suspense, useState, useEffect } from 'react';
import { projectsData, skillsData } from '../mock';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ExternalLink, Code, Play, Lock, ArrowUpLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ProjectDetailsDialog = lazy(() => import('./ProjectDetailsDialog'));

const highlightElement = (selector) => {
  const el = document.querySelector(selector);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.classList.remove('target-highlight');
  // Force reflow so animation replays on repeated clicks
  void el.offsetWidth;
  el.classList.add('target-highlight');
  setTimeout(() => el.classList.remove('target-highlight'), 1800);
};

const ProjectCard = ({ project, translatedProject, t, onOpenDetails, onNavigateSkill, openUrl }) => {
  const demoUrl = project.demo || project.link;
  const sourceUrl = project.source || project.link;

  return (
    <Card id={`project-${project.id}`} className="project-card">
      <div className="project-image-container">
        <img
          src={project.image}
          alt={`Illustration du projet ${translatedProject.title}`}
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
            {t.projects.competenciesLabel} :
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
      setTimeout(() => {
        highlightElement(`#project-${projectId}`);
        if (openModal) {
          setTimeout(() => setSelectedProjectId(projectId), 350);
        }
      }, 60);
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

        <div className="projects-filter-bar" role="group" aria-label="Filtrer les projets par compétence">
          <button
            type="button"
            className={`filter-pill ${activeFilter === null ? 'active' : ''}`}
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
                onOpenDetails={setSelectedProjectId}
                onNavigateSkill={handleNavigateSkill}
                openUrl={openUrl}
              />
            );
          })}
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
