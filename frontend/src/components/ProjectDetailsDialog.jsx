import React from 'react';
import { Code, Play, Lock, ArrowUpLeft, ImagePlus } from 'lucide-react';
import { Button } from './ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from './ui/carousel';

const ProjectDetailsDialog = ({
  closeDialog,
  openUrl,
  onNavigateSkill,
  selectedProject,
  selectedTranslated,
  t,
}) => {
  const demoUrl = selectedProject.demo || selectedProject.link;
  const sourceUrl = selectedProject.source || selectedProject.link;
  const screenshots =
    selectedProject.screenshots && selectedProject.screenshots.length > 0
      ? selectedProject.screenshots
      : [selectedProject.image];

  return (
    <Dialog open onOpenChange={(open) => !open && closeDialog()}>
      <DialogContent className="bg-slate-950/95 backdrop-blur-xl border border-slate-700/70 text-slate-100 max-w-4xl w-[92vw] max-h-[88vh] overflow-y-auto rounded-2xl shadow-2xl text-left">
        <div className="project-dialog">
          <DialogHeader className="pb-4 border-b border-slate-800 mb-5 text-left">
            <DialogTitle className="text-2xl font-bold text-white">
              {selectedTranslated.title}
            </DialogTitle>
            <DialogDescription className="text-slate-300 text-sm mt-1">
              {selectedTranslated.category} · {selectedProject.year}
              {selectedProject.duration ? ` · ${selectedProject.duration}` : ''}
            </DialogDescription>
          </DialogHeader>

          <div className="dialog-body flex flex-col lg:flex-row gap-6">
            <div className="lg:w-5/12 w-full flex flex-col gap-4">
              <div className="relative px-2">
                <Carousel className="w-full" opts={{ loop: false }}>
                  <CarouselContent>
                    {screenshots.map((src, idx) => (
                      <CarouselItem key={`${src}-${idx}`}>
                        <img
                          src={src}
                          alt={`${t.a11y.screenshotAltPrefix} ${idx + 1} ${t.a11y.screenshotAltConnector} ${selectedTranslated.title}`}
                          className="w-full h-auto max-h-[320px] rounded-lg object-contain bg-slate-900 border border-slate-800"
                          loading="lazy"
                          decoding="async"
                        />
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  {screenshots.length > 1 && (
                    <>
                      <CarouselPrevious className="-left-2 h-11 w-11 sm:h-9 sm:w-9 bg-slate-900/95 border-slate-600 text-slate-100 hover:bg-slate-800 hover:text-white" />
                      <CarouselNext className="-right-2 h-11 w-11 sm:h-9 sm:w-9 bg-slate-900/95 border-slate-600 text-slate-100 hover:bg-slate-800 hover:text-white" />
                    </>
                  )}
                </Carousel>
              </div>

              {selectedProject.hasScrumProofSlot && (
                /* TODO: Populate selectedProject.scrumProofImage in src/mock.js */
                <div className="dialog-section">
                  <h4 className="dialog-section-title">{t.projects.labels.scrumProof}</h4>
                  {selectedProject.scrumProofImage ? (
                    <img
                      src={selectedProject.scrumProofImage}
                      alt={`${t.projects.labels.scrumProof} - ${selectedTranslated.title}`}
                      className="w-full h-auto max-h-[240px] rounded-lg object-contain bg-slate-900 border border-slate-800 mt-2"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div
                      className="mt-2 flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-slate-600 bg-slate-900/60 px-4 py-8 text-center text-slate-300"
                      role="img"
                      aria-label={t.projects.labels.scrumProofTodo}
                    >
                      <ImagePlus size={24} className="text-yellow-400" aria-hidden="true" />
                      <span className="text-xs font-medium">{t.projects.labels.scrumProofTodo}</span>
                    </div>
                  )}
                </div>
              )}

              <div className="dialog-section">
                <h4 className="dialog-section-title">{t.projects.labels.techStack}</h4>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedProject.technologies.map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {selectedProject.competencies && selectedProject.competencies.length > 0 && (
                <div className="dialog-section">
                  <h4 className="dialog-section-title">{t.projects.labels.competencies}</h4>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedProject.competencies.map((compId) => {
                      const comp = t.skills.items.find((s) => s.id === compId);
                      if (!comp) return null;
                      return (
                        <a
                          key={compId}
                          href={`#skill-${compId}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigateSkill(compId);
                          }}
                          className="competency-link-tag"
                        >
                          <ArrowUpLeft size={14} aria-hidden="true" />
                          <span>{comp.name}</span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="lg:w-7/12 w-full space-y-3.5">
              <div className="dialog-section">
                <h4 className="dialog-section-title">{t.projects.labels.clientContext}</h4>
                <p className="dialog-section-text">{selectedTranslated.clientContext}</p>
              </div>

              <div className="dialog-section">
                <h4 className="dialog-section-title">{t.projects.labels.need}</h4>
                <p className="dialog-section-text">{selectedTranslated.need}</p>
              </div>

              <div className="dialog-section">
                <h4 className="dialog-section-title">{t.projects.labels.solution}</h4>
                <p className="dialog-section-text">{selectedTranslated.solution}</p>
              </div>

              <div className="dialog-section">
                <h4 className="dialog-section-title">{t.projects.labels.results}</h4>
                <p className="dialog-section-text">{selectedTranslated.results}</p>
              </div>
            </div>
          </div>

          <DialogFooter className="flex flex-wrap justify-end gap-2 pt-5 mt-5 border-t border-slate-800">
            <Button
              type="button"
              variant="outline"
              className="bg-white text-slate-950 hover:bg-slate-200 border-none rounded-lg px-4 inline-flex items-center gap-2 font-semibold"
              onClick={(e) => openUrl(e, demoUrl)}
              disabled={!demoUrl}
            >
              {demoUrl ? <Play size={16} aria-hidden="true" /> : <Lock size={16} aria-hidden="true" />}
              <span>{demoUrl ? t.projects.liveDemo : t.projects.noDemo}</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              className="bg-transparent text-white border border-slate-600 hover:bg-slate-800 rounded-lg px-4 inline-flex items-center gap-2 font-semibold"
              onClick={(e) => openUrl(e, sourceUrl)}
              disabled={!sourceUrl}
            >
              {sourceUrl ? <Code size={16} aria-hidden="true" /> : <Lock size={16} aria-hidden="true" />}
              <span>{sourceUrl ? t.projects.source : t.projects.sourceUnavailable}</span>
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectDetailsDialog;
