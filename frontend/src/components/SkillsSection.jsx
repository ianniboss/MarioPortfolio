import './SkillsSection.css';
import React from 'react';
import { skillsData, projectsData } from '../mock';
import { Layers, Gauge, Users, ArrowUpRight, CheckCircle2, Compass } from 'lucide-react';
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
    // Reset project filter if needed, scroll cleanly, highlight and focus target card
    window.dispatchEvent(new CustomEvent('navigateToProject', { detail: { projectId, openModal: false } }));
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
                tabIndex={-1}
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

          {/* TODO: Populate t.skills.beyondCurriculum.items in src/translations/index.js */}
          <article
            id="skills-beyond-curriculum"
            className="skill-block beyond-curriculum-block"
            style={{ '--skill-accent': 'var(--mario-yellow)' }}
          >
            <div className="skill-block-header beyond-curriculum-header">
              <div className="skill-icon-badge" aria-hidden="true">
                <Compass size={24} style={{ color: 'var(--mario-yellow)' }} />
              </div>
              <div className="skill-heading-group">
                <h3 className="skill-block-title">{t.skills.beyondCurriculum.title}</h3>
              </div>
            </div>

            {t.skills.beyondCurriculum.items.length > 0 ? (
              <ul className="skill-knowhow-list">
                {t.skills.beyondCurriculum.items.map((item, idx) => (
                  <li key={idx} className="skill-knowhow-item">
                    <CheckCircle2
                      size={17}
                      className="skill-check-icon"
                      style={{ color: 'var(--mario-yellow)' }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="beyond-curriculum-todo">
                {t.skills.beyondCurriculum.todoPlaceholder}
              </p>
            )}
          </article>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
