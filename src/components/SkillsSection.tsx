import { SKILL_GROUPS } from '../data/profile';

export function SkillsSection({ themeSlug = 'night-city' }: { themeSlug?: string }) {
  return (
    <section id="skills" className="bg-[var(--vibe-bg-base)] py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="max-w-[58ch]">
          <p className="font-mono text-xs md:text-sm tracking-[0.12em] text-[var(--vibe-hot-bright)]">
            {`config/${themeSlug}/disciplines.ts`}
          </p>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold text-[#F5F5F7] leading-[1.06]">
            Tools, benches &amp;{' '}
            <span className="wavy-underline-blue">thinking habits</span>.
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          {SKILL_GROUPS.map((group) => (
            <article
              key={group.id}
              className="rounded-3xl bg-[var(--vibe-panel)] border border-[var(--vibe-border)] p-8 md:p-10"
            >
              <div className="flex items-baseline justify-between gap-4 pb-6 border-b border-[var(--vibe-border)]">
                <div>
                  <span className="font-mono text-xs font-semibold text-[var(--vibe-accent)] tabular-nums">
                    {group.index}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl md:text-3xl font-bold text-[#F5F5F7]">
                    {group.title}
                  </h3>
                </div>
              </div>
              <p className="mt-4 text-sm text-[#9AA4C2]">{group.subtitle}</p>

              <dl className="mt-6 divide-y divide-[var(--vibe-border)]">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4"
                  >
                    <dt className="sm:col-span-5 font-semibold text-sm md:text-[15px] text-[var(--vibe-blue-soft)]">
                      {skill.name}
                    </dt>
                    <dd className="sm:col-span-7 text-sm text-[#CBD2E6] leading-relaxed">
                      {skill.role}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
