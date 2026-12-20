import {
  BUILD_LAYERS,
  CLIENT_VERTICALS,
  WEB_STACK_ITEMS,
  WORKFLOW_CAPABILITIES,
} from '../data/profile';

export function WebSystemsSection({ themeSlug = 'night-city' }: { themeSlug?: string }) {
  return (
    <section
      id="web-systems"
      className="bg-[var(--vibe-bg-mid)] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        {/* Intro split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs md:text-sm tracking-[0.12em] text-[var(--vibe-blue-soft)]">
              {`src/chapters/${themeSlug}/01_web_systems.ts`}
            </p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold text-[#F5F5F7] leading-[1.06]">
              Underneath every calm interface sits{' '}
              <span className="wavy-underline-blue">systems design</span>.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6 text-base md:text-lg text-[#CBD2E6] leading-[1.75] max-w-[66ch]">
            <p>
              On the surface, a website looks like typography, layout, and buttons. Underneath, the
              work I care about is how data moves, how quickly an interface responds, how cleanly a
              workflow automates repetitive decisions, and whether the product still holds up when
              real people rely on it every day.
            </p>
            <p>
              I treat AI tools as force multipliers inside that process—not shortcuts around
              thinking. <strong className="text-[var(--vibe-accent)] font-semibold">Google Gemini Studio</strong>{' '}
              helps me rapidly explore architecture options, test prompts, and iterate on
              interactive concepts. <strong className="text-[var(--vibe-accent)] font-semibold">Claude Code</strong>{' '}
              and <strong className="text-[var(--vibe-accent)] font-semibold">Cursor</strong> let me move from
              idea to working implementation at high speed—refactoring components, tightening logic,
              and catching subtle bugs while keeping full control over the codebase.
            </p>
          </div>
        </div>

        {/* Three Build Layers */}
        <div className="mt-20 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {BUILD_LAYERS.map((layer) => (
            <article
              key={layer.index}
              className="rounded-3xl bg-[var(--vibe-panel-deep)] border border-[var(--vibe-border-blue)] p-8 md:p-10 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-sm font-semibold text-[var(--vibe-accent)] tabular-nums">
                  {layer.index}
                </span>
                <h3 className="mt-4 font-display text-2xl md:text-3xl font-bold text-[#F5F5F7]">
                  {layer.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-[var(--vibe-hot-bright)]">
                  {layer.question}
                </p>
                <p className="mt-5 text-sm md:text-base text-[#CBD2E6] leading-[1.7]">
                  {layer.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Modern Web Stack ledger */}
        <div className="mt-24 md:mt-28 pt-14 border-t border-[var(--vibe-border-blue)]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9AA4C2]">
                The Modern Web Stack
              </p>
              <h3 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[#F5F5F7]">
                One cohesive tool for every job.
              </h3>
            </div>
            <p className="text-sm md:text-base text-[#9AA4C2] max-w-[44ch]">
              Consistent iteration beats hype—shipping clean builds early, testing on real screens,
              and refining ruthlessly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-0 border-t border-[var(--vibe-border-blue)]">
            {WEB_STACK_ITEMS.map((item) => (
              <div
                key={item.tool}
                className="py-8 border-b border-[var(--vibe-border-blue)]"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="font-display text-xl font-bold text-[#F5F5F7]">
                    {item.tool}
                  </h4>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--vibe-blue-soft)] shrink-0">
                    {item.stage}
                  </span>
                </div>
                <p className="mt-3 text-sm md:text-[15px] text-[#CBD2E6] leading-[1.68]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Automated AI Workflows + Client Verticals */}
        <div className="mt-24 md:mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="vibe-surface lg:col-span-5 rounded-3xl bg-[var(--vibe-panel-warm)] border border-[var(--vibe-border-warm)] p-8 md:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--vibe-accent)]">
              Workflows &amp; Lightweight ERPs
            </p>
            <h3 className="mt-3 font-display text-2xl md:text-3xl font-bold text-[#F5F5F7]">
              Replacing scattered spreadsheets with calm hubs.
            </h3>
            <p className="mt-4 text-sm md:text-base text-[#CBD2E6] leading-[1.7]">
              Most growing practices do not need bloated enterprise software—they need lightweight,
              reliable operational hubs connected directly to their data.
            </p>
            <ul className="mt-7 space-y-3.5 border-t border-[var(--vibe-border-warm)] pt-6">
              {WORKFLOW_CAPABILITIES.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-3 text-sm md:text-[15px] text-[#E8ECF7]"
                >
                  <span aria-hidden="true" className="text-[var(--vibe-hot-bright)] font-mono mt-0.5">
                    →
                  </span>
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            {CLIENT_VERTICALS.map((vertical) => (
              <article
                key={vertical.index}
                className="flex-1 rounded-3xl bg-[var(--vibe-panel-deep)] border border-[var(--vibe-border-blue)] p-8 md:p-10"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--vibe-accent)]">
                    Client Focus · {vertical.index}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl md:text-3xl font-bold text-[#F5F5F7]">
                  {vertical.title}
                </h3>
                <p className="mt-2 text-sm md:text-base font-medium text-[var(--vibe-blue-soft)]">
                  {vertical.tagline}
                </p>
                <p className="mt-4 text-sm md:text-base text-[#CBD2E6] leading-[1.7]">
                  {vertical.body}
                </p>
                <p className="mt-6 pt-5 border-t border-[var(--vibe-border-blue)] font-mono text-xs text-[#9AA4C2]">
                  {vertical.deliverables.join('  ·  ')}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
