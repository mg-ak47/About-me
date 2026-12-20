export type VibeTheme = 'city' | 'sundown';
export type VibeMode = 'auto' | VibeTheme;
export type SundownPhase = 'golden' | 'coral' | 'twilight';

export interface TrackChapter {
  id: string;
  timeSec: number;
  label: string;
  vibe: string;
  mode: string;
}

export interface AudioTrack {
  id: 'starboy' | 'notion' | 'show-me-love';
  title: string;
  shortTitle: string;
  artist: string;
  album: string;
  src: string;
  coverArt: string | null;
  defaultDurationLabel: string;
  defaultVolume: number;
  vibe: VibeTheme;
  sundownPhase?: SundownPhase;
  chapters: TrackChapter[];
}

export interface CoverSwatch {
  name: string;
  hex: string;
  role: string;
  textDark?: boolean;
}

export const STARBOY_CHAPTERS: TrackChapter[] = [
  { id: 'intro', timeSec: 0, label: 'Intro · Neon Boot', vibe: 'Atmosphere & synth pulse', mode: 'setup.ts' },
  { id: 'beat', timeSec: 14, label: 'Beat Drop · Lock In', vibe: 'Kick & bassline enter', mode: 'build.ts' },
  { id: 'verse1', timeSec: 46, label: 'Verse I · Architecture', vibe: 'Mapping clean systems', mode: 'schema.sql' },
  { id: 'chorus1', timeSec: 78, label: 'Chorus I · Ship Mode', vibe: 'Full Starboy energy', mode: 'deploy.sh' },
  { id: 'bridge', timeSec: 118, label: 'Verse II · Hardware', vibe: 'Circuits & sensor tuning', mode: 'lunarx.py' },
  { id: 'chorus2', timeSec: 156, label: 'Chorus II · Midnight', vibe: 'Peak focus session', mode: 'refactor.ts' },
  { id: 'outro', timeSec: 198, label: 'Outro · Cool Down', vibe: 'Review & commit', mode: 'git_push.sh' },
];

export const NOTION_CHAPTERS: TrackChapter[] = [
  { id: 'notion-intro', timeSec: 0, label: 'Intro · Golden Ember Riff', vibe: 'Crisp indie guitar & warm analog grit', mode: 'golden_ember.ts' },
  { id: 'notion-verse1', timeSec: 12, label: 'Verse I · Endless Question', vibe: 'Upbeat percussion & restless drive', mode: 'motion.ts' },
  { id: 'notion-chorus1', timeSec: 54, label: 'Chorus I · Golden Ember', vibe: 'Full overdrive & warm sunset shimmer', mode: 'ember_gold.css' },
  { id: 'notion-verse2', timeSec: 86, label: 'Verse II · Signal & Noise', vibe: 'Driving bassline & Echo Studios flow', mode: 'EchoCore.tsx' },
  { id: 'notion-bridge', timeSec: 122, label: 'Bridge · Sunset Afterglow', vibe: 'Layered harmonies & late evening sparks', mode: 'automate.py' },
  { id: 'notion-outro', timeSec: 160, label: 'Outro · Tape Spin Down', vibe: 'Vintage floppy outro fade', mode: 'ship.sh' },
];

export const SHOW_ME_LOVE_CHAPTERS: TrackChapter[] = [
  { id: 'sunset-intro', timeSec: 0, label: 'Coral Shore · Dusk', vibe: 'Warm coastal sunset & acoustic pulse', mode: 'sundown.ts' },
  { id: 'shoreline', timeSec: 12, label: 'Shoreline Groove · Tyla', vibe: 'Breeze & rhythm kick in', mode: 'tide_wave.ts' },
  { id: 'coastline', timeSec: 38, label: 'Verse I · Coral Horizon', vibe: 'Burnt amber melting into coral sky', mode: 'horizon.css' },
  { id: 'afterglow', timeSec: 68, label: 'Chorus · Afterglow', vibe: 'Golden reflection on twilight sea', mode: 'afterglow.ts' },
  { id: 'twilight', timeSec: 102, label: 'Verse II · Midnight Palms', vibe: 'Ocean twilight meets city neon', mode: 'city_glow.ts' },
  { id: 'tide-out', timeSec: 138, label: 'Outro · Evening Drift', vibe: 'Late night drift fade out', mode: 'commit.sh' },
];

export const PLAYLIST_TRACKS: AudioTrack[] = [
  {
    id: 'starboy',
    title: 'Starboy',
    shortTitle: 'Starboy',
    artist: 'The Weeknd & Daft Punk',
    album: 'Starboy (2016) · Night City',
    src: '/assets/aistudio/341.The_Weeknd_Daft_Punk_-_Starboy_6dd4269f.mp3',
    coverArt: '/assets/aistudio/image_ce4f51ed.png',
    defaultDurationLabel: '3:49',
    defaultVolume: 0.42,
    vibe: 'city',
    chapters: STARBOY_CHAPTERS,
  },
  {
    id: 'notion',
    title: 'Notion',
    shortTitle: 'Notion',
    artist: 'The Rare Occasions',
    album: 'Notion · Golden Ember',
    src: '/assets/aistudio/The_Rare_Occasions_-_Notion_69609aac.mp3',
    coverArt: '/assets/aistudio/image_609b3b4a.png',
    defaultDurationLabel: '3:15',
    defaultVolume: 0.42,
    vibe: 'sundown',
    sundownPhase: 'golden',
    chapters: NOTION_CHAPTERS,
  },
  {
    id: 'show-me-love',
    title: 'Show Me Love (with Tyla)',
    shortTitle: 'Show Me Love',
    artist: 'WizTheMc, bees & honey, Tyla',
    album: 'Show Me Love · Coral & Twilight',
    src: '/assets/aistudio/Show_Me_Love__with_Tyla__e9ad1a47.mp3',
    coverArt: '/assets/aistudio/image_653b6d7a.png',
    defaultDurationLabel: '2:57',
    defaultVolume: 0.42,
    vibe: 'sundown',
    sundownPhase: 'coral',
    chapters: SHOW_ME_LOVE_CHAPTERS,
  },
];

export const BGM_TRACK = PLAYLIST_TRACKS[0];

export function getTrackIndexForTheme(
  vibe: VibeTheme,
  sundownPhase: SundownPhase = 'golden'
): number {
  if (vibe === 'city') return 0;
  if (sundownPhase === 'golden') return 1;
  return 2;
}

export const COVER_ART_SWATCHES: CoverSwatch[] = [
  { name: 'Starboy Red', hex: '#E50938', role: 'Backdrop Crimson' },
  { name: 'Headline Gold', hex: '#F5CE1B', role: 'Wordmark & CTAs', textDark: true },
  { name: 'Electric Cobalt', hex: '#1D6BFF', role: 'Key-Light Rim' },
  { name: 'Vinyl Obsidian', hex: '#07060B', role: 'Leather Base' },
];

export const SUNDOWN_PHASE_LABELS: Record<SundownPhase, string> = {
  golden: 'Golden Ember',
  coral: 'Coral Horizon',
  twilight: 'Ocean Twilight',
};

export function getThemeLabel(
  vibe: VibeTheme,
  sundownPhase: SundownPhase = 'golden'
): string {
  return vibe === 'sundown' ? SUNDOWN_PHASE_LABELS[sundownPhase] : 'Night City';
}

export function getThemeSlug(
  vibe: VibeTheme,
  sundownPhase: SundownPhase = 'golden'
): string {
  return getThemeLabel(vibe, sundownPhase).toLowerCase().replace(/\s+/g, '-');
}

export const SUNDOWN_PHASE_SWATCHES: Record<SundownPhase, CoverSwatch[]> = {
  golden: [
    { name: 'Golden Ember', hex: '#FFD875', role: 'Champagne Gold', textDark: true },
    { name: 'Notion Flame', hex: '#DF553A', role: 'Cover Terracotta' },
    { name: 'Burnished Amber', hex: '#F59E0B', role: 'Warm Highlights', textDark: true },
    { name: 'Smoked Espresso', hex: '#130A07', role: 'Deep Base' },
  ],
  coral: [
    { name: 'Golden Hour', hex: '#FFB347', role: 'Sundown Sun', textDark: true },
    { name: 'Horizon Coral', hex: '#FF5E7E', role: 'Sunset Bloom' },
    { name: 'Twilight Tide', hex: '#38BDF8', role: 'Evening Ocean', textDark: true },
    { name: 'Dusk Plum', hex: '#110916', role: 'Night Transition' },
  ],
  twilight: [
    { name: 'Lantern Amber', hex: '#F59E0B', role: 'Boardwalk Lights', textDark: true },
    { name: 'Afterglow Rose', hex: '#E84393', role: 'Skyline Dusk' },
    { name: 'Coastal Teal', hex: '#2DD4BF', role: 'Ocean Reflection', textDark: true },
    { name: 'Ocean Night', hex: '#09121E', role: 'Deep Tide Base' },
  ],
};

export const SUNDOWN_SWATCHES: CoverSwatch[] = SUNDOWN_PHASE_SWATCHES.golden;

export function getSwatchesForVibe(
  vibe: VibeTheme,
  sundownPhase: SundownPhase = 'golden'
): CoverSwatch[] {
  return vibe === 'sundown' ? SUNDOWN_PHASE_SWATCHES[sundownPhase] : COVER_ART_SWATCHES;
}

export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '0:00';
  }
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function parseTimestampSeconds(input: string): number | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (/^\d+(\.\d+)?$/.test(trimmed)) {
    const val = Number(trimmed);
    return Number.isFinite(val) && val >= 0 ? Math.floor(val) : null;
  }
  const match = trimmed.match(/^(\d+):([0-5]\d)$/);
  if (!match) return null;
  const mins = Number(match[1]);
  const secs = Number(match[2]);
  return mins * 60 + secs;
}

export function getActiveChapterIndex(
  currentTime: number,
  chapters: TrackChapter[] = STARBOY_CHAPTERS
): number {
  if (!Number.isFinite(currentTime) || currentTime < 0) return 0;
  let active = 0;
  for (let i = 0; i < chapters.length; i += 1) {
    if (currentTime >= chapters[i].timeSec) {
      active = i;
    } else {
      break;
    }
  }
  return active;
}

export function clampUnit(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value < 0) return 0;
  if (value > 1) return 1;
  return value;
}

export function calculateProgressPercent(currentTime: number, duration: number): number {
  if (!Number.isFinite(duration) || duration <= 0) return 0;
  return clampUnit(currentTime / duration) * 100;
}

export function generateWaveformBars(count: number, seedOffset = 0): number[] {
  const safeCount = Math.max(8, Math.min(96, Math.floor(count)));
  const bars: number[] = [];
  for (let i = 0; i < safeCount; i += 1) {
    const t = i / safeCount;
    const envelope = 0.35 + 0.55 * Math.sin(t * Math.PI);
    const wave =
      0.5 +
      0.28 * Math.sin(i * 0.75 + seedOffset) +
      0.16 * Math.cos(i * 1.9 + 0.6 + seedOffset) +
      0.08 * Math.sin(i * 3.3 + seedOffset);
    const height = Math.max(0.18, Math.min(1, envelope * wave * 1.18));
    bars.push(Number(height.toFixed(3)));
  }
  return bars;
}
