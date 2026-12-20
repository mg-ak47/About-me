import { Check, Copy, Play, Terminal } from 'lucide-react';
import { useState } from 'react';
import {
  type CodeTab,
  type CodeTokenKind,
  codeTabToPlainText,
} from '../data/codeSnippets';
import {
  type AudioTrack,
  PLAYLIST_TRACKS,
  type SundownPhase,
  type VibeMode,
  type VibeTheme,
  formatAudioTime,
  getSwatchesForVibe,
  getThemeLabel,
  getThemeSlug,
} from '../utils/audioLogic';

const TOKEN_COLORS: Record<CodeTokenKind, string> = {
  plain: 'text-[#E8ECF7]',
  keyword: 'text-[var(--vibe-hot-bright)]',
  string: 'text-[var(--vibe-accent)]',
  key: 'text-[var(--vibe-blue-soft)]',
  type: 'text-[#93C5FD]',
  number: 'text-[var(--vibe-accent-bright)]',
  comment: 'text-[#737C99] italic',
  punct: 'text-[#A0A8C2]',
};

interface CodeBioCardProps {
  activeTrack?: AudioTrack;
  vibeMode?: VibeMode;
  resolvedVibe?: VibeTheme;
  sundownPhase?: SundownPhase;
  isPlaying?: boolean;
  currentTime?: number;
  volume?: number;
  playbackRate?: number;
  liked?: boolean;
}

function buildLiveCodeTabs(
  activeTrack: AudioTrack,
  vibeMode: VibeMode,
  resolvedVibe: VibeTheme,
  sundownPhase: SundownPhase,
  isPlaying: boolean,
  currentTime: number,
  volume: number,
  playbackRate: number,
  liked: boolean
): CodeTab[] {
  const themeLabel = getThemeLabel(resolvedVibe, sundownPhase);
  const themeSlug = getThemeSlug(resolvedVibe, sundownPhase);
  const swatches = getSwatchesForVibe(resolvedVibe, sundownPhase);
  const goldHex = swatches[0]?.hex ?? '#F5CE1B';
  const flameHex = swatches[1]?.hex ?? '#E50938';
  const baseHex = swatches[3]?.hex ?? '#07060B';

  const profileTab: CodeTab = {
    id: 'profile',
    filename: 'profile.ts',
    lang: 'TypeScript',
    lines: [
      [
        { text: 'export const ', kind: 'keyword' },
        { text: 'developer', kind: 'key' },
        { text: ' = {', kind: 'punct' },
      ],
      [
        { text: '  handle: ', kind: 'key' },
        { text: "'akale7777'", kind: 'string' },
        { text: ',', kind: 'punct' },
      ],
      [
        { text: '  status: ', kind: 'key' },
        { text: "'Middle Schooler'", kind: 'string' },
        { text: ',', kind: 'punct' },
      ],
      [
        { text: '  studio: ', kind: 'key' },
        { text: "'Echo Studios'", kind: 'string' },
        { text: ', ', kind: 'punct' },
        { text: '// group of businesses', kind: 'comment' },
      ],
      [
        { text: '  soundtrack: ', kind: 'key' },
        { text: `'${activeTrack.title} — ${activeTrack.artist}'`, kind: 'string' },
        { text: ',', kind: 'punct' },
      ],
      [
        { text: '  theme: ', kind: 'key' },
        { text: `'${themeLabel}'`, kind: 'string' },
        { text: ', ', kind: 'punct' },
        { text: `// ${goldHex} · ${flameHex}`, kind: 'comment' },
      ],
      [{ text: '  socials: {', kind: 'key' }],
      [
        { text: '    ig: ', kind: 'key' },
        { text: "'@akale7777'", kind: 'string' },
        { text: ',', kind: 'punct' },
      ],
      [
        { text: '    snap: ', kind: 'key' },
        { text: "'mg_akale777'", kind: 'string' },
        { text: ',', kind: 'punct' },
      ],
      [
        { text: '    spotify: ', kind: 'key' },
        { text: "'ak777'", kind: 'string' },
      ],
      [{ text: '  },', kind: 'punct' }],
      [
        { text: '  pmunRank: ', kind: 'key' },
        { text: '4', kind: 'number' },
        { text: ', ', kind: 'punct' },
        { text: '// Yemen · FAO', kind: 'comment' },
      ],
      [{ text: '} as const;', kind: 'punct' }],
    ],
  };

  const stackTab: CodeTab = {
    id: 'stack',
    filename: 'stack.config.ts',
    lang: 'TypeScript',
    lines: [
      [
        {
          text: `// Live theme: ${themeLabel} (${themeSlug}) · Audio: ${activeTrack.shortTitle}`,
          kind: 'comment',
        },
      ],
      [
        { text: 'export const ', kind: 'keyword' },
        { text: 'buildStack', kind: 'key' },
        { text: ': ', kind: 'punct' },
        { text: 'StackLayer[]', kind: 'type' },
        { text: ' = [', kind: 'punct' },
      ],
      [
        { text: '  { stage: ', kind: 'punct' },
        { text: "'blueprint'", kind: 'string' },
        { text: ',  tool: ', kind: 'punct' },
        { text: "'Figma'", kind: 'string' },
        { text: ' },', kind: 'punct' },
      ],
      [
        { text: '  { stage: ', kind: 'punct' },
        { text: "'ai_proto'", kind: 'string' },
        { text: ',   tool: ', kind: 'punct' },
        { text: "'Google Gemini Studio'", kind: 'string' },
        { text: ' },', kind: 'punct' },
      ],
      [
        { text: '  { stage: ', kind: 'punct' },
        { text: "'build'", kind: 'string' },
        { text: ',      tool: ', kind: 'punct' },
        { text: "'Cursor & Claude Code'", kind: 'string' },
        { text: ' },', kind: 'punct' },
      ],
      [
        { text: '  { stage: ', kind: 'punct' },
        { text: "'version'", kind: 'string' },
        { text: ',    tool: ', kind: 'punct' },
        { text: "'GitHub'", kind: 'string' },
        { text: ' },', kind: 'punct' },
      ],
      [
        { text: '  { stage: ', kind: 'punct' },
        { text: "'deploy'", kind: 'string' },
        { text: ',     tool: ', kind: 'punct' },
        { text: "'Vercel'", kind: 'string' },
        { text: ' },', kind: 'punct' },
      ],
      [
        { text: '  { stage: ', kind: 'punct' },
        { text: "'database'", kind: 'string' },
        { text: ',   tool: ', kind: 'punct' },
        { text: "'Supabase'", kind: 'string' },
        { text: ' },', kind: 'punct' },
      ],
      [
        { text: '  { stage: ', kind: 'punct' },
        { text: "'vibe_sync'", kind: 'string' },
        { text: ',  tool: ', kind: 'punct' },
        { text: `'${themeLabel} · ${goldHex}'`, kind: 'string' },
        { text: ' },', kind: 'punct' },
      ],
      [{ text: '];', kind: 'punct' }],
    ],
  };

  const makexTab: CodeTab = {
    id: 'makex',
    filename: 'lunarx.py',
    lang: 'Python',
    lines: [
      [
        {
          text: `# MakeX LunarX · Soundtrack: ${activeTrack.shortTitle} [${themeLabel}]`,
          kind: 'comment',
        },
      ],
      [
        { text: 'def ', kind: 'keyword' },
        { text: 'run_autonomous', kind: 'type' },
        { text: '(bot, notebook):', kind: 'punct' },
      ],
      [
        { text: '    platforms = [', kind: 'plain' },
        { text: "'Arduino Uno'", kind: 'string' },
        { text: ', ', kind: 'punct' },
        { text: "'Pi 5'", kind: 'string' },
        { text: ', ', kind: 'punct' },
        { text: "'mBot2'", kind: 'string' },
        { text: ']', kind: 'punct' },
      ],
      [
        { text: '    theme_hex = ', kind: 'plain' },
        { text: `'${goldHex}'`, kind: 'string' },
        { text: '  ', kind: 'plain' },
        { text: `# ${themeSlug}`, kind: 'comment' },
      ],
      [
        { text: '    ', kind: 'plain' },
        { text: 'if ', kind: 'keyword' },
        { text: 'not bot.wires_secured():', kind: 'plain' },
      ],
      [
        { text: '        ', kind: 'plain' },
        { text: 'return ', kind: 'keyword' },
        { text: "notebook.log('recheck routing')", kind: 'string' },
      ],
      [
        { text: '    bot.calibrate(sensors=', kind: 'plain' },
        { text: "['ultrasonic', 'rfid']", kind: 'string' },
        { text: ')', kind: 'punct' },
      ],
      [
        { text: '    ', kind: 'plain' },
        { text: 'return ', kind: 'keyword' },
        { text: `'${activeTrack.id}:repeatable_run'`, kind: 'string' },
      ],
    ],
  };

  const spotifyTab: CodeTab = {
    id: 'spotify',
    filename: 'spotify.ts',
    lang: 'Live State',
    lines: [
      [
        {
          text: `// Synced live: ${themeLabel} (${vibeMode})`,
          kind: 'comment',
        },
      ],
      [
        { text: 'export const ', kind: 'keyword' },
        { text: 'nowPlaying', kind: 'key' },
        { text: ' = {', kind: 'punct' },
      ],
      [
        { text: '  track: ', kind: 'key' },
        { text: `'${activeTrack.title}'`, kind: 'string' },
        { text: ',', kind: 'punct' },
      ],
      [
        { text: '  theme: ', kind: 'key' },
        { text: `'${themeLabel}'`, kind: 'string' },
        { text: ',', kind: 'punct' },
      ],
      [
        { text: '  palette: [', kind: 'key' },
        { text: `'${goldHex}'`, kind: 'string' },
        { text: ', ', kind: 'punct' },
        { text: `'${flameHex}'`, kind: 'string' },
        { text: ', ', kind: 'punct' },
        { text: `'${baseHex}'`, kind: 'string' },
        { text: '],', kind: 'punct' },
      ],
      [
        { text: '  playing: ', kind: 'key' },
        { text: String(isPlaying), kind: isPlaying ? 'number' : 'keyword' },
        { text: ',', kind: 'punct' },
      ],
      [
        { text: '  position: ', kind: 'key' },
        { text: `'${formatAudioTime(currentTime)}'`, kind: 'string' },
        { text: ',', kind: 'punct' },
      ],
      [
        { text: '  volume: ', kind: 'key' },
        { text: `${Math.round(volume * 100)}`, kind: 'number' },
        { text: ', ', kind: 'punct' },
        { text: '// %', kind: 'comment' },
      ],
      [
        { text: '  speed: ', kind: 'key' },
        { text: `${playbackRate}`, kind: 'number' },
        { text: ', ', kind: 'punct' },
        { text: '// x', kind: 'comment' },
      ],
      [
        { text: '  liked: ', kind: 'key' },
        { text: String(liked), kind: liked ? 'number' : 'punct' },
      ],
      [{ text: '};', kind: 'punct' }],
    ],
  };

  return [profileTab, stackTab, makexTab, spotifyTab];
}

function getRunOutput(
  tabId: string,
  activeTrack: AudioTrack,
  resolvedVibe: VibeTheme,
  sundownPhase: SundownPhase,
  isPlaying: boolean,
  currentTime: number
): string {
  const themeLabel = getThemeLabel(resolvedVibe, sundownPhase);
  const goldHex = getSwatchesForVibe(resolvedVibe, sundownPhase)[0]?.hex ?? '#F5CE1B';
  switch (tabId) {
    case 'profile':
      return `→ { handle: 'akale7777', studio: 'Echo Studios', soundtrack: '${activeTrack.shortTitle}', theme: '${themeLabel} (${goldHex})' }`;
    case 'stack':
      return `→ 7 layers verified [${themeLabel} · ${goldHex}]: Figma · Gemini · Claude/Cursor · GitHub · Vercel · Supabase`;
    case 'makex':
      return `→ [${themeLabel}] sensors=['ultrasonic','rfid'] · track='${activeTrack.shortTitle}' → '${activeTrack.id}:repeatable_run'`;
    case 'spotify':
      return `→ live audio state: '${activeTrack.title}' [${themeLabel} · ${goldHex}] · ${isPlaying ? 'PLAYING' : 'PAUSED'} @ ${formatAudioTime(currentTime)}`;
    default:
      return '→ executed cleanly';
  }
}

export function CodeBioCard({
  activeTrack = PLAYLIST_TRACKS[0],
  vibeMode = 'auto',
  resolvedVibe = 'city',
  sundownPhase = 'golden',
  isPlaying = false,
  currentTime = 0,
  volume = 0.42,
  playbackRate = 1,
  liked = false,
}: CodeBioCardProps) {
  const [activeId, setActiveId] = useState('profile');
  const [copied, setCopied] = useState(false);
  const [runLog, setRunLog] = useState<string | null>(null);

  const allTabs = buildLiveCodeTabs(
    activeTrack,
    vibeMode,
    resolvedVibe,
    sundownPhase,
    isPlaying,
    currentTime,
    volume,
    playbackRate,
    liked
  );
  const activeTab = allTabs.find((t) => t.id === activeId) ?? allTabs[0];

  const handleSelectTab = (tabId: string) => {
    if (tabId === activeId) return;
    setActiveId(tabId);
    setRunLog(null);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeTabToPlainText(activeTab));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted frames
    }
  };

  const handleRun = () => {
    setRunLog(getRunOutput(activeTab.id, activeTrack, resolvedVibe, sundownPhase, isPlaying, currentTime));
  };

  return (
    <div className="vibe-surface rounded-2xl overflow-hidden bg-[var(--vibe-bg-mid)] border border-[var(--vibe-blue)]/35 shadow-[0_24px_70px_-20px_rgba(29,107,255,0.35)]">
      {/* Editor title bar */}
      <div className="bg-[var(--vibe-panel-deep)] border-b border-[var(--vibe-border-blue)]">
        <div className="flex items-center justify-between gap-2 px-3.5 sm:px-4 py-2.5 border-b border-[var(--vibe-border-blue)]/70">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[var(--vibe-hot)]" />
              <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[var(--vibe-accent)]" />
              <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[var(--vibe-blue)]" />
            </div>
            <span className="ml-1 font-mono text-[11px] text-[#8F9AB8] truncate">
              akale7777-studio / {activeTab.filename}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleRun}
              aria-label={`Run ${activeTab.filename}`}
              className="inline-flex items-center gap-1.5 rounded-md bg-[var(--vibe-accent)] hover:bg-[var(--vibe-accent-bright)] text-[#07060B] font-mono text-[11px] font-bold px-2.5 py-1 transition-colors cursor-pointer"
            >
              <Play className="w-2.5 h-2.5 fill-current" />
              Run
            </button>

            <button
              type="button"
              onClick={handleCopy}
              aria-label={`Copy ${activeTab.filename}`}
              className="inline-flex items-center gap-1 text-[11px] font-mono text-[#9AA3BC] hover:text-[var(--vibe-accent)] transition-colors shrink-0 cursor-pointer p-1"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[var(--vibe-accent)]" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Dedicated full-width tab bar */}
        <div className="flex items-center gap-1 px-3 py-2 overflow-x-auto bg-[var(--vibe-bg-base)]/40">
          {allTabs.map((tab) => {
            const selected = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectTab(tab.id)}
                className={`px-3 py-1.5 rounded-md font-mono text-[11px] sm:text-[12px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selected
                    ? 'bg-[var(--vibe-bg-mid)] text-[var(--vibe-accent)] border border-[var(--vibe-blue)]/55'
                    : 'text-[#9AA3BC] hover:text-[#F5F5F7] border border-transparent'
                }`}
              >
                {tab.filename}
              </button>
            );
          })}
        </div>
      </div>

      {/* Syntax-highlighted lines */}
      <div className="p-4 sm:p-5 overflow-x-auto min-h-[268px]">
        <pre className="font-mono text-[12px] sm:text-[13px] leading-[1.72]">
          <code>
            {activeTab.lines.map((tokens, rowIdx) => (
              <div key={`${activeTab.id}-${rowIdx}`} className="flex">
                <span
                  aria-hidden="true"
                  className="select-none w-7 pr-4 text-right text-[#465680] tabular-nums shrink-0"
                >
                  {rowIdx + 1}
                </span>
                <span className="whitespace-pre">
                  {tokens.map((tok, tokIdx) => (
                    <span key={tokIdx} className={TOKEN_COLORS[tok.kind]}>
                      {tok.text}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>

      {/* Interactive Run output console */}
      {runLog && (
        <div className="px-4 py-2.5 bg-[var(--vibe-bg-base)] border-t border-[var(--vibe-hot)]/40 font-mono text-[11px] text-[var(--vibe-accent)] break-words">
          <span className="text-[var(--vibe-hot-bright)] mr-2">$</span>
          {runLog}
        </div>
      )}

      {/* Editor status bar */}
      <div className="px-4 py-2 bg-[var(--vibe-panel-deep)] border-t border-[var(--vibe-border-blue)] flex items-center justify-between gap-4 font-mono text-[11px] text-[#9AA3BC]">
        <span className="inline-flex items-center gap-1.5 truncate">
          <Terminal className="w-3 h-3 text-[var(--vibe-blue-soft)] shrink-0" />
          <span>{activeTab.lang}</span>
        </span>
        <span className="text-[var(--vibe-accent)] tabular-nums shrink-0">
          {activeTab.lines.length} lines · UTF-8
        </span>
      </div>
    </div>
  );
}
