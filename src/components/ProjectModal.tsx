import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { ProjectItem } from '../types/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
      />

      <div className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[var(--vibe-panel-deep)] border border-[var(--vibe-border-blue)] shadow-2xl">
        <div className="relative h-[220px] sm:h-[290px] bg-[var(--vibe-bg-base)] overflow-hidden">
          {project.image ? (
            <img
              src={project.image}
              alt={project.imageAlt || project.title}
              className="w-full h-full object-cover brightness-[0.86]"
            />
          ) : project.visualVariant ? (
            <ProjectVisual variant={project.visualVariant} />
          ) : null}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[var(--vibe-bg-base)]/85 border border-[var(--vibe-border-blue)] text-[#F5F5F7] hover:bg-[var(--vibe-hot)] hover:border-[var(--vibe-hot)] inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-7 sm:p-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--vibe-accent)] tabular-nums">
            {project.categoryLabel} · {project.year}
          </p>

          <h2
            id="project-modal-title"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#F5F5F7] leading-tight"
          >
            {project.title}
          </h2>

          <p className="mt-4 text-base text-[#CBD2E6] leading-[1.72]">
            {project.summary}
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[var(--vibe-border-blue)]">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--vibe-blue-soft)]">
                The Challenge
              </h3>
              <p className="mt-2 text-sm text-[#CBD2E6] leading-[1.68]">
                {project.challenge}
              </p>
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--vibe-blue-soft)]">
                The Approach
              </h3>
              <p className="mt-2 text-sm text-[#CBD2E6] leading-[1.68]">
                {project.approach}
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[var(--vibe-border-blue)]">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#9AA4C2]">
              Key Highlights
            </h3>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-[#F5F5F7]/90"
                >
                  <span aria-hidden="true" className="text-[var(--vibe-hot-bright)] font-mono">
                    ~
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 rounded-2xl bg-[var(--vibe-panel-warm)] border border-[var(--vibe-border-warm)] p-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--vibe-accent)]">
              Outcome
            </h3>
            <p className="mt-2 text-sm md:text-base text-[#F5F5F7] leading-[1.68]">
              {project.outcome}
            </p>
          </div>

          <p className="mt-7 pt-5 border-t border-[var(--vibe-border-blue)] font-mono text-xs text-[#9AA4C2]">
            {project.tools.join('  ·  ')}
          </p>
        </div>
      </div>
    </div>
  );
}
