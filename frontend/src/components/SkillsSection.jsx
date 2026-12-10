import './SkillsSection.css';
import React from 'react';
import { skillsData, projectsData } from '../mock';
import { Layers, Gauge, Users, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const iconMap = {
  layers: Layers,
  gauge: Gauge,
  users: Users
};

const SkillsSection = () => {
  const { t } = useLanguage();

  const navigateToProject = (e, projectId) => {
    e.preventDefault();
    // Ensure filter is reset so target project is always visible
    window.dispatchEvent(new CustomEvent('navigateToProject', { detail: { projectId, openModal: true } }));
  };

  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">{t.skills.title}</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">{t.skills.subtitle}</p>
        </div>

        <div className="skills-list">
          {skillsData.map((skill) => {
            const translatedSkill = t.skills.items.find((item) => item.id === skill.id);
            if (!translatedSkill) return null;

            const IconComponent = iconMap[skill.icon] || Layers;
            const relatedProjects = projectsData.filter((p) =>
              p.competencies?.includes(skill.id)
            );

            return (
              <article
                key={skill.id}
                id={`skill-${skill.id}`}
                className="skill-block"
                style={{ '--skill-accent': skill.color }}
              >
                <div className="skill-block-header">
                  <div className="skill-icon-badge" aria-hidden="true">
                    <IconComponent size={26} style={{ color: skill.color }} />
                  </div>
                  <div className="skill-heading-group">
                    <span className="skill-kicker">{translatedSkill.shortLabel}</span>
                    <h3 className="skill-block-title">{translatedSkill.name}</h3>
                  </div>
                </div>

                <div className="skill-block-body">
                  <div className="skill-column">
                    <h4 className="skill-subheading">{t.skills.progressionLabel}</h4>
                    <p className="skill-prose">{translatedSkill.progression}</p>
                  </div>

                  <div className="skill-column">
                    <h4 className="skill-subheading">{t.skills.knowHowLabel}</h4>
                    <ul className="skill-knowhow-list">
                      {translatedSkill.knowHow.map((point, idx) => (
                        <li key={idx} className="skill-knowhow-item">
                          <CheckCircle2
                            size={17}
                            className="skill-check-icon"
                            style={{ color: skill.color }}
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {relatedProjects.length > 0 && (
                  <div className="skill-projects-footer">
                    <h4 className="skill-subheading">{t.skills.relatedProjectsLabel}</h4>
                    <div className="skill-project-links">
                      {relatedProjects.map((project) => {
                        const projectText = t.projects.itemsById[project.id];
                        const title = projectText?.title || project.title;
                        const category = projectText?.category || project.category;

                        return (
                          <a
                            key={project.id}
                            href={`#project-${project.id}`}
                            onClick={(e) => navigateToProject(e, project.id)}
                            className="skill-project-link"
                          >
                            <div className="skill-project-link-text">
                              <span className="skill-project-title">{title}</span>
                              <span className="skill-project-meta">
                                {category} · {project.year}
                              </span>
                            </div>
                            <ArrowUpRight size={18} className="skill-project-arrow" aria-hidden="true" />
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
