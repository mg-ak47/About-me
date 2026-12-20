import {
  ECHO_VENTURE_PILLARS,
  MAKER_PROTOTYPING_PILLARS,
  PHYSICAL_MAKING_NOTES,
} from '../data/profile';

export function MakerVentureSection({ themeSlug = 'night-city' }: { themeSlug?: string }) {
  return (
    <section id="maker" className="bg-[var(--vibe-bg-warm)] py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs md:text-sm tracking-[0.12em] text-[var(--vibe-accent)]">
              {`src/ventures/${themeSlug}/echo_studios.json`}
            </p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold text-[#F5F5F7] leading-[1.08]">
              Echo Studios — a group of businesses{' '}
              <span className="wavy-underline-gold">built to launch</span>.
            </h2>
            <p className="mt-6 text-base md:text-lg text-[#CBD2E6] leading-[1.75] max-w-[60ch]">
              Echo Studios is a group of businesses where I own multiple startups. The main center
              of the group is launching and creating business websites, custom apps, and AI
              automations—while also running creative and physical product ventures on the same
              lean launch stack.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { label: '01', title: 'Business Websites', tone: 'text-[var(--vibe-blue-soft)]' },
                { label: '02', title: 'Custom Apps', tone: 'text-[var(--vibe-accent)]' },
                { label: '03', title: 'AI Automations', tone: 'text-[var(--vibe-hot-bright)]' },
              ].map((core) => (
                <div
                  key={core.label}
                  className="vibe-surface rounded-2xl bg-[var(--vibe-panel-deep)]/90 border border-[var(--vibe-border-blue)] px-4 py-3.5"
                >
                  <p className={`font-mono text-[11px] font-semibold tracking-[0.16em] ${core.tone}`}>
                    {core.label}
                  </p>
                  <p className="mt-1 font-display text-sm md:text-[15px] font-bold text-[#F5F5F7]">
                    {core.title}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 divide-y divide-[var(--vibe-border-warm)] border-t border-b border-[var(--vibe-border-warm)]">
              {ECHO_VENTURE_PILLARS.map((pillar) => (
                <div key={pillar.title} className="py-5">
                  <h3 className="font-display text-xl font-semibold text-[#F5F5F7]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm md:text-[15px] text-[#CBD2E6] leading-[1.65]">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="relative overflow-hidden rounded-[28px] border border-[var(--vibe-hot)]/40 bg-[var(--vibe-bg-base)]">
              <img
                src="/src/assets/images/project_3d_echo_1797736745592.jpg"
                alt="Matte white and subtle seafoam 3D-printed architectural forms resting on stone beside minimalist packaging."
                width={1200}
                height={750}
                className="w-full h-[360px] sm:h-[440px] lg:h-[520px] object-cover brightness-[0.88] contrast-[1.08]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, var(--vibe-bg-warm) 0%, transparent 60%)',
                }}
              />
              <figcaption className="absolute bottom-0 inset-x-0 p-6 md:p-8 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--vibe-accent)]">
                    Echo Studios · Group of Businesses
                  </p>
                  <p className="mt-1 font-display text-xl md:text-2xl font-semibold text-[#F5F5F7]">
                    Websites, apps, AI automations &amp; ventures.
                  </p>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* 3D Prototyping & Why Physical Making Matters */}
        <div className="mt-20 md:mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9AA4C2] mb-6">
              3D Printing &amp; Rapid Prototyping
            </p>
            <div className="space-y-5">
              {MAKER_PROTOTYPING_PILLARS.map((item) => (
                <article
                  key={item.index}
                  className="rounded-2xl bg-[var(--vibe-panel-warm)] border border-[var(--vibe-border-warm)] p-6 md:p-7"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-sm font-semibold text-[var(--vibe-hot-bright)] tabular-nums">
                      {item.index}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#F5F5F7]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm md:text-[15px] text-[#CBD2E6] leading-[1.68]">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9AA4C2] mb-6">
              Why Physical Making Matters
            </p>
            <div className="vibe-surface rounded-3xl bg-[var(--vibe-panel-deep)] border border-[var(--vibe-border-blue)] p-8 md:p-10 h-full flex flex-col justify-between">
              <div className="space-y-8">
                {PHYSICAL_MAKING_NOTES.map((note) => (
                  <div key={note.title}>
                    <h3 className="font-display text-xl md:text-2xl font-bold text-[#F5F5F7]">
                      {note.title}
                    </h3>
                    <p className="mt-2 text-sm md:text-base text-[#CBD2E6] leading-[1.7]">
                      {note.body}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-10 pt-6 border-t border-[var(--vibe-border-blue)] text-sm text-[var(--vibe-blue-soft)]">
                Every startup inside Echo Studios shares one core launch engine: clean websites,
                custom apps, and AI automations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
