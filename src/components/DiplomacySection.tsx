import {
  CASE_STUDY_PILLARS,
  PMUN_PILLARS,
  SCHOOL_SUBJECTS,
  STUDY_BLOCKS,
  THREAD_PRINCIPLES,
  TIMELINE_ITEMS,
} from '../data/profile';

export function DiplomacySection({ themeSlug = 'night-city' }: { themeSlug?: string }) {
  return (
    <section id="diplomacy" className="bg-[var(--vibe-bg-base)] py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs md:text-sm tracking-[0.12em] text-[var(--vibe-accent)]">
              {`notes/${themeSlug}/diplomacy_and_study.md`}
            </p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold text-[#F5F5F7] leading-[1.06]">
              Clear thinking holds up{' '}
              <span className="wavy-underline-sm">away from the screen</span>.
            </h2>
          </div>
          <p className="lg:col-span-5 text-base md:text-lg text-[#CBD2E6] leading-[1.72]">
            Whether representing a nation in committee, breaking down a historical disaster, or
            staying ahead across six core subjects as a Middle Schooler, the same structured habit
            applies: understand the root system first, then communicate clearly.
          </p>
        </div>

        {/* PMUN Yemen FAO Spotlight + Case Studies */}
        <div className="mt-16 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <article className="lg:col-span-7 rounded-3xl bg-[var(--vibe-panel-warm)] border border-[var(--vibe-border-warm)] p-8 md:p-12">
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 border-b border-[var(--vibe-border-warm)]">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--vibe-hot-bright)]">
                  Podar Model United Nations
                </p>
                <h3 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[#F5F5F7]">
                  Yemen · FAO Committee
                </h3>
              </div>
              <div className="text-left sm:text-right">
                <p className="font-display text-4xl md:text-5xl font-extrabold text-[var(--vibe-accent)] tabular-nums">
                  4th
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9AA4C2]">
                  Committee Finish
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-7">
              {PMUN_PILLARS.map((pillar) => (
                <div key={pillar.index}>
                  <span className="font-mono text-xs font-semibold text-[var(--vibe-accent)] tabular-nums">
                    {pillar.index}
                  </span>
                  <h4 className="mt-2 font-display text-lg font-bold text-[#F5F5F7]">
                    {pillar.title}
                  </h4>
                  <p className="mt-2 text-sm text-[#CBD2E6] leading-[1.65]">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </article>

          <article className="lg:col-span-5 rounded-3xl bg-[var(--vibe-panel-deep)] border border-[var(--vibe-border-blue)] p-8 md:p-10 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--vibe-blue-soft)]">
                Research &amp; Case Studies
              </p>
              <h3 className="mt-2 font-display text-2xl md:text-3xl font-bold text-[#F5F5F7]">
                Bhopal Gas Tragedy — Root-Cause Brief
              </h3>
              <div className="mt-7 space-y-5">
                {CASE_STUDY_PILLARS.map((item) => (
                  <div key={item.title} className="border-t border-[var(--vibe-border-blue)] pt-4">
                    <h4 className="font-display text-lg font-semibold text-[#F5F5F7]">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-sm text-[#CBD2E6] leading-[1.65]">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>

        {/* Middle Schooler Quantitative Execution */}
        <div className="vibe-surface mt-16 md:mt-20 rounded-3xl bg-[var(--vibe-panel)] border border-[var(--vibe-border)] p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--vibe-accent)]">
                Middle Schooler Academics
              </p>
              <h3 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[#F5F5F7]">
                Quantitative study rhythm across 6 subjects.
              </h3>
              <p className="mt-4 text-sm md:text-base text-[#CBD2E6] leading-[1.7]">
                Balancing full-stack builds, Echo Studios, and robotics alongside school works because I
                run study schedules with specific targets instead of vague hours.
              </p>
              <p className="mt-6 font-mono text-xs md:text-sm text-[var(--vibe-blue-soft)] leading-relaxed">
                {SCHOOL_SUBJECTS.join('  ·  ')}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {STUDY_BLOCKS.map((block) => (
                <div
                  key={block.label}
                  className="vibe-surface rounded-2xl bg-[var(--vibe-bg-mid)] border border-[var(--vibe-border-blue)] p-6"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--vibe-hot-bright)]">
                    {block.label}
                  </p>
                  <p className="mt-3 text-sm text-[#CBD2E6] leading-[1.65]">
                    {block.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Story Timeline + Common Thread */}
        <div className="mt-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9AA4C2] mb-6">
              Track Across Disciplines
            </p>
            <ol className="border-t border-[var(--vibe-border)]">
              {TIMELINE_ITEMS.map((item) => (
                <li
                  key={item.title}
                  className="py-6 border-b border-[var(--vibe-border)] grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6"
                >
                  <div className="sm:col-span-3">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--vibe-accent)]">
                      {item.period}
                    </span>
                    <p className="mt-1 text-xs text-[#9AA4C2]">{item.lane}</p>
                  </div>
                  <div className="sm:col-span-9">
                    <h4 className="font-display text-xl font-bold text-[#F5F5F7]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm md:text-[15px] text-[#CBD2E6] leading-[1.68]">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9AA4C2] mb-6">
              The Common Thread
            </p>
            <div className="space-y-6">
              {THREAD_PRINCIPLES.map((rule) => (
                <article
                  key={rule.index}
                  className="rounded-2xl bg-[var(--vibe-panel-warm)] border border-[var(--vibe-border-warm)] p-7"
                >
                  <span className="font-mono text-xs font-semibold text-[var(--vibe-accent)] tabular-nums">
                    {rule.index}
                  </span>
                  <h4 className="mt-2 font-display text-xl font-bold text-[#F5F5F7]">
                    {rule.title}
                  </h4>
                  <p className="mt-2 text-sm md:text-[15px] text-[#CBD2E6] leading-[1.68]">
                    {rule.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
