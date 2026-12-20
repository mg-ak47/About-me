import {
  BENCH_BUILDS,
  CIRCUITS_TO_SOFTWARE,
  HARDWARE_PLATFORMS,
  MAKEX_DISCIPLINES,
} from '../data/profile';

export function RoboticsSection({ themeSlug = 'night-city' }: { themeSlug?: string }) {
  return (
    <section id="robotics" className="bg-[var(--vibe-bg-studio)] py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="max-w-[68ch]">
          <p className="font-mono text-xs md:text-sm tracking-[0.12em] text-[var(--vibe-blue-soft)]">
            {`hardware/${themeSlug}/makex_lunarx.py`}
          </p>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold text-[#F5F5F7] leading-[1.06]">
            Stress-testing logic against{' '}
            <span className="wavy-underline-blue">physics and pressure</span>.
          </h2>
          <p className="mt-6 text-base md:text-lg text-[#CBD2E6] leading-[1.75]">
            On a screen, a bug simply fails to render. On a competition floor or breadboard, loose
            wires, noisy sensor pulses, and shifting battery voltage turn untested assumptions into
            instant run failures. Building real hardware sharpens engineering honesty.
          </p>
        </div>

        {/* Hardware platforms */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {HARDWARE_PLATFORMS.map((platform) => (
            <article
              key={platform.name}
              className="rounded-3xl bg-[var(--vibe-panel)] border border-[var(--vibe-border-blue)] p-8 md:p-9"
            >
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--vibe-accent)]">
                {platform.focus}
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold text-[#F5F5F7]">
                {platform.name}
              </h3>
              <p className="mt-4 text-sm md:text-[15px] text-[#CBD2E6] leading-[1.7]">
                {platform.body}
              </p>
            </article>
          ))}
        </div>

        {/* MakeX LunarX spotlight */}
        <div className="mt-20 md:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <figure className="relative overflow-hidden rounded-[28px] border border-[var(--vibe-blue)]/40 bg-[var(--vibe-bg-mid)]">
              <img
                src="/src/assets/images/project_makex_lunarx_1797736748184.jpg"
                alt="Modular brushed-aluminum competition robotics rover with clean cable routing on a practice arena surface."
                width={1200}
                height={750}
                className="w-full h-[320px] sm:h-[400px] lg:h-[470px] object-cover brightness-[0.88] contrast-[1.08]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, var(--vibe-bg-mid) 0%, transparent 60%)',
                }}
              />
              <figcaption className="absolute bottom-0 inset-x-0 p-6 md:p-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--vibe-blue-soft)]">
                  MakeX World Championship
                </p>
                <p className="mt-1 font-display text-2xl md:text-3xl font-bold text-[#F5F5F7]">
                  LunarX Challenge Engineering Cycle
                </p>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9AA4C2]">
              Arena Discipline
            </p>
            <h3 className="font-display text-3xl md:text-4xl font-bold text-[#F5F5F7] leading-tight">
              Flashiness loses to repeatability on the mat.
            </h3>
            <div className="space-y-5 pt-2">
              {MAKEX_DISCIPLINES.map((item) => (
                <div key={item.index} className="pb-5 border-b border-[var(--vibe-border-blue)] last:border-b-0">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-semibold text-[var(--vibe-accent)] tabular-nums">
                      {item.index}
                    </span>
                    <h4 className="font-display text-xl font-semibold text-[#F5F5F7]">
                      {item.title}
                    </h4>
                  </div>
                  <p className="mt-2 text-sm md:text-[15px] text-[#CBD2E6] leading-[1.68] pl-7">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bench prototypes */}
        <div className="mt-24 md:mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9AA4C2]">
              Bench Prototypes
            </p>
            <h3 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[#F5F5F7]">
              Clean wiring and explicit state tables.
            </h3>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {BENCH_BUILDS.map((build) => (
                <article
                  key={build.title}
                  className="rounded-2xl bg-[var(--vibe-panel)] border border-[var(--vibe-border-blue)] p-6"
                >
                  <h4 className="font-display text-lg font-bold text-[#F5F5F7]">
                    {build.title}
                  </h4>
                  <p className="mt-2 text-sm text-[#CBD2E6] leading-[1.65]">
                    {build.body}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <figure className="relative overflow-hidden rounded-[28px] border border-[var(--vibe-hot)]/35 bg-[var(--vibe-bg-mid)]">
              <img
                src="/src/assets/images/project_robotics_bench_1797736747538.jpg"
                alt="Tidy Arduino Uno bench with cleanly routed jumper wires, ultrasonic sensor, micro servo gate, and LED matrix."
                width={1200}
                height={750}
                className="w-full h-[320px] sm:h-[400px] lg:h-[440px] object-cover brightness-[0.88] contrast-[1.06]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, var(--vibe-bg-mid) 0%, transparent 60%)',
                }}
              />
              <figcaption className="absolute bottom-0 inset-x-0 p-6 md:p-7">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--vibe-hot-bright)]">
                  Arduino Uno · Sensors · MAX7219
                </p>
                <p className="mt-1 font-display text-xl font-semibold text-[#F5F5F7]">
                  Every module verified standalone before integration.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* From Circuits Back to Software */}
        <div className="mt-24 pt-12 border-t border-[var(--vibe-border-blue)] grid grid-cols-1 md:grid-cols-3 gap-8">
          {CIRCUITS_TO_SOFTWARE.map((item) => (
            <div key={item.title}>
              <h4 className="font-display text-xl font-bold text-[#F5F5F7]">
                {item.title}
              </h4>
              <p className="mt-2 text-sm md:text-[15px] text-[#CBD2E6] leading-[1.68]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
