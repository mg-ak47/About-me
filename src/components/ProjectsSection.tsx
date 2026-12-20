import { ArrowUpRight } from 'lucide-react';
import { CATEGORY_OPTIONS } from '../data/profile';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { filterProjects, getCategoryCounts } from '../utils/portfolioLogic';
import { ProjectVisual } from './ProjectVisual';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  activeCategory: ProjectCategory;
  themeSlug?: string;
  onCategoryChange: (category: ProjectCategory) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({
  projects,
  activeCategory,
  themeSlug = 'night-city',
  onCategoryChange,
  onSelectProject,
}: ProjectsSectionProps) {
  const counts = getCategoryCounts(projects);
  const filtered = filterProjects(projects, activeCategory);

  return (
    <section id="work" className="bg-[var(--vibe-bg-mid)] py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-[54ch]">
            <p className="font-mono text-xs md:text-sm tracking-[0.12em] text-[var(--vibe-blue-soft)]">
              {`archive/${themeSlug}/projects.json`}
            </p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold text-[#F5F5F7] leading-[1.06]">
              Every build, drop &amp;{' '}
              <span className="wavy-underline-gold">research brief</span>.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="inline-flex max-w-full overflow-x-auto gap-1.5 rounded-full bg-[var(--vibe-panel-deep)] p-1.5 border border-[var(--vibe-border-blue)]"
          >
            {CATEGORY_OPTIONS.map((option) => {
              const active = activeCategory === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(option.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[var(--vibe-accent)] text-[#07060B]'
                      : 'text-[#CBD2E6] hover:text-[#F5F5F7]'
                  }`}
                >
                  <span>{option.label}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      active ? 'text-[#07060B]/75' : 'text-[#9AA4C2]'
                    }`}
                  >
                    {counts[option.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Archive grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {filtered.map((project, index) => {
            const spanWide = activeCategory === 'all' && index === 0;
            return (
              <article
                key={project.id}
                className={`group rounded-3xl bg-[var(--vibe-panel-deep)] border border-[var(--vibe-border-blue)] overflow-hidden flex flex-col hover:border-[var(--vibe-hot)]/80 transition-colors ${
                  spanWide ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="relative h-[240px] md:h-[280px] overflow-hidden bg-[var(--vibe-bg-base)]">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt || project.title}
                      width={1200}
                      height={750}
                      className="w-full h-full object-cover brightness-[0.86] contrast-[1.08] group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  ) : project.visualVariant ? (
                    <ProjectVisual
                      variant={project.visualVariant}
                      className="group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  ) : null}
                </div>

                <div className="p-7 md:p-8 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.16em]">
                    <span className="text-[var(--vibe-accent)]">{project.categoryLabel}</span>
                    <span className="text-[#9AA4C2] tabular-nums">{project.year}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold text-[#F5F5F7] leading-snug">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm md:text-[15px] text-[#CBD2E6] leading-[1.68] flex-1">
                    {project.summary}
                  </p>

                  <p className="mt-6 pt-4 border-t border-[var(--vibe-border-blue)] font-mono text-xs text-[#9AA4C2] truncate">
                    {project.tools.slice(0, 3).join(' · ')}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--vibe-blue-soft)] hover:text-[var(--vibe-accent)] transition-colors self-start cursor-pointer"
                  >
                    Read case notes
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
