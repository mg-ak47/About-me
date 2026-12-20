import {
  type AudioTrack,
  type SundownPhase,
  type VibeTheme,
  getSwatchesForVibe,
  getThemeLabel,
} from '../utils/audioLogic';

interface WaveDividerProps {
  topColor: string;
  bottomColor: string;
  accentColor?: string;
  crestColor?: string;
  flip?: boolean;
  heightClass?: string;
}

export function WaveDivider({
  topColor,
  bottomColor,
  accentColor = 'var(--vibe-wave-accent)',
  crestColor = 'var(--vibe-wave-crest)',
  flip = false,
  heightClass = 'h-16 md:h-24',
}: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`vibe-surface relative w-full overflow-hidden leading-none select-none ${heightClass}`}
      style={{ backgroundColor: topColor, marginTop: '-1px', marginBottom: '-1px' }}
    >
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className={`block w-[112%] -ml-[6%] h-full ${flip ? 'scale-x-[-1]' : ''}`}
      >
        <path
          d="M0,78 C220,152 440,18 720,76 C1000,134 1220,24 1440,84 L1440,160 L0,160 Z"
          fill={crestColor}
          className="animate-wave-reverse"
          style={{ transition: 'fill 1.8s ease' }}
        />
        <path
          d="M0,96 C260,36 520,148 800,82 C1080,16 1280,126 1440,72 L1440,160 L0,160 Z"
          fill={accentColor}
          className="animate-wave-slow"
          style={{ transition: 'fill 1.8s ease' }}
        />
        <path
          d="M0,114 C280,156 540,42 840,104 C1120,158 1300,72 1440,110 L1440,160 L0,160 Z"
          fill={bottomColor}
          style={{ transition: 'fill 1.8s ease' }}
        />
      </svg>
    </div>
  );
}

interface WaveRibbonProps {
  activeTrack: AudioTrack;
  resolvedVibe: VibeTheme;
  sundownPhase: SundownPhase;
}

export function WaveRibbon({ activeTrack, resolvedVibe, sundownPhase }: WaveRibbonProps) {
  const themeLabel = getThemeLabel(resolvedVibe, sundownPhase);
  const goldHex = getSwatchesForVibe(resolvedVibe, sundownPhase)[0]?.hex ?? '#F5CE1B';
  const items = [
    { text: `${activeTrack.shortTitle.toUpperCase()} · NOW PLAYING`, tone: 'text-[var(--vibe-accent)]' },
    {
      text: `${themeLabel.toUpperCase()} · ${goldHex}`,
      tone: 'text-[var(--vibe-blue-soft)]',
    },
    { text: 'Echo Studios', tone: 'text-[var(--vibe-hot-bright)]' },
    { text: 'AI App & Web Systems', tone: 'text-[#E8ECF7]' },
    { text: 'MakeX LunarX Challenge', tone: 'text-[#E8ECF7]' },
    { text: `const vibe = () => '${activeTrack.shortTitle} · ${themeLabel}'`, tone: 'text-[var(--vibe-blue-soft)]' },
    { text: 'Arduino Uno & Raspberry Pi 5', tone: 'text-[#E8ECF7]' },
    { text: 'PMUN 4th · Yemen (FAO)', tone: 'text-[var(--vibe-accent)]' },
    { text: 'Middle Schooler', tone: 'text-[var(--vibe-hot-bright)]' },
  ];

  const repeated = [...items, ...items];
  return (
    <div
      aria-label="Core disciplines and theme tags"
      className="vibe-surface relative w-full overflow-hidden bg-[var(--vibe-bg-studio)] border-y border-[var(--vibe-blue)]/25 py-4 md:py-5"
    >
      <div className="flex w-max animate-ribbon whitespace-nowrap">
        {repeated.map((item, idx) => (
          <span
            key={`${item.text}-${idx}`}
            className={`inline-flex items-center gap-7 px-5 font-mono text-xs md:text-[13px] tracking-[0.14em] ${item.tone}`}
          >
            <span>{item.text}</span>
            <span aria-hidden="true" className="text-[var(--vibe-hot)] font-bold">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
