import {
  ArrowUpRight,
  Check,
  Copy,
  Disc3,
  Heart,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  SunMoon,
  Terminal,
} from 'lucide-react';
import { type FormEvent, type KeyboardEvent, useMemo, useRef, useState } from 'react';
import type { ProfileSettings } from '../types/portfolio';
import {
  type AudioTrack,
  SUNDOWN_PHASE_LABELS,
  type SundownPhase,
  type VibeMode,
  type VibeTheme,
  formatAudioTime,
  generateWaveformBars,
  getActiveChapterIndex,
  getSwatchesForVibe,
  getThemeLabel,
  getThemeSlug,
} from '../utils/audioLogic';
import { cleanSocialHandle } from '../utils/portfolioLogic';
import {
  QUICK_COMMANDS,
  type TerminalLine,
  type TerminalLineTone,
  getInitialTerminalLines,
  makeLine,
  runTerminalCommand,
} from '../utils/terminalLogic';
import { TrackArtwork } from './TrackArtwork';

interface StarboyStudioSectionProps {
  profile: ProfileSettings;
  tracks: AudioTrack[];
  trackIndex: number;
  activeTrack: AudioTrack;
  vibeMode: VibeMode;
  resolvedVibe: VibeTheme;
  sundownPhase: SundownPhase;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  playbackRate: number;
  audioReady: boolean;
  liked: boolean;
  onTogglePlay: () => void;
  onSelectTrack: (index: number, forcePlay?: boolean) => void;
  onNextTrack: () => void;
  onPrevTrack: () => void;
  onSetVibeMode: (mode: VibeMode) => void;
  onSelectSundownPhase: (phase: SundownPhase) => void;
  onToggleMute: () => void;
  onVolumeChange: (next: number) => void;
  onSeek: (nextSeconds: number) => void;
  onSetPlaybackRate: (rate: number) => void;
  onToggleLike: () => void;
}

const SPEED_OPTIONS = [0.75, 1, 1.25] as const;

const VIBE_OPTIONS: { id: VibeMode; label: string }[] = [
  { id: 'city', label: 'Night City' },
  { id: 'auto', label: 'Auto Shift' },
  { id: 'sundown', label: 'Beach Sundown' },
];

const SUNDOWN_STAGE_DOTS: { id: SundownPhase; label: string; song: string; color: string }[] = [
  { id: 'golden', label: 'Golden Ember', song: 'Notion', color: '#DF553A' },
  { id: 'coral', label: 'Coral Horizon', song: 'Show Me Love', color: '#FF5E7E' },
  { id: 'twilight', label: 'Ocean Twilight', song: 'Show Me Love', color: '#2DD4BF' },
];

const TERMINAL_TONES: Record<TerminalLineTone, string> = {
  default: 'text-[#E8ECF7]',
  gold: 'text-[var(--vibe-accent)]',
  blue: 'text-[var(--vibe-blue-soft)]',
  red: 'text-[var(--vibe-hot-bright)]',
  muted: 'text-[#8F9AB8]',
};

export function StarboyStudioSection({
  profile,
  tracks,
  trackIndex,
  activeTrack,
  vibeMode,
  resolvedVibe,
  sundownPhase,
  isPlaying,
  isMuted,
  volume,
  currentTime,
  duration,
  playbackRate,
  audioReady,
  liked,
  onTogglePlay,
  onSelectTrack,
  onNextTrack,
  onPrevTrack,
  onSetVibeMode,
  onSelectSundownPhase,
  onToggleMute,
  onVolumeChange,
  onSeek,
  onSetPlaybackRate,
  onToggleLike,
}: StarboyStudioSectionProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [copiedSpotify, setCopiedSpotify] = useState(false);

  // Interactive terminal state
  const [lines, setLines] = useState<TerminalLine[]>(() => getInitialTerminalLines());
  const [cmdInput, setCmdInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const outputRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const waveformBars = useMemo(() => generateWaveformBars(48, trackIndex * 1.4), [trackIndex]);
  const swatches = getSwatchesForVibe(resolvedVibe, sundownPhase);
  const themeLabel = getThemeLabel(resolvedVibe, sundownPhase);
  const themeSlug = getThemeSlug(resolvedVibe, sundownPhase);
  const accentHex = swatches[0]?.hex ?? '#F5CE1B';
  const activeChapterIdx = getActiveChapterIndex(currentTime, activeTrack.chapters);
  const progressRatio = duration > 0 ? Math.min(1, Math.max(0, currentTime / duration)) : 0;
  const spotify = cleanSocialHandle(profile.spotifyHandle);

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => {
        setCopiedHex((prev) => (prev === hex ? null : prev));
      }, 1600);
    } catch {
      // Ignore clipboard failures in restricted frames
    }
  };

  const handleCopySpotify = async () => {
    try {
      await navigator.clipboard.writeText(spotify);
      setCopiedSpotify(true);
      window.setTimeout(() => setCopiedSpotify(false), 1600);
    } catch {
      // Ignore clipboard failures in restricted frames
    }
  };

  const executeCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const result = runTerminalCommand(trimmed, profile, {
      trackTitle: activeTrack.title,
      trackArtist: activeTrack.artist,
      trackIndex,
      isPlaying,
      isMuted,
      volume,
      currentTime,
      duration,
      playbackRate,
      liked,
      vibeMode,
      resolvedVibe,
      sundownPhase,
    });

    setHistory((prev) => [trimmed, ...prev.slice(0, 19)]);
    setHistoryIdx(-1);

    if (result.action?.type === 'clear') {
      setLines(getInitialTerminalLines());
      setCmdInput('');
      return;
    }

    const echoLine = makeLine(`akale7777@studio ~ % ${trimmed}`, 'gold');
    setLines((prev) => [...prev, echoLine, ...result.lines].slice(-48));
    setCmdInput('');

    if (result.action) {
      switch (result.action.type) {
        case 'play':
          if (!isPlaying) onTogglePlay();
          break;
        case 'pause':
          if (isPlaying) onTogglePlay();
          break;
        case 'toggle_play':
          onTogglePlay();
          break;
        case 'next_track':
          onNextTrack();
          break;
        case 'prev_track':
          onPrevTrack();
          break;
        case 'select_track':
          onSelectTrack(result.action.index, true);
          break;
        case 'set_vibe':
          onSetVibeMode(result.action.mode);
          break;
        case 'set_sundown_phase':
          onSelectSundownPhase(result.action.phase);
          break;
        case 'mute':
          if (!isMuted) onToggleMute();
          break;
        case 'unmute':
          if (isMuted) onToggleMute();
          break;
        case 'seek':
          onSeek(result.action.seconds);
          break;
        case 'volume':
          onVolumeChange(result.action.level);
          break;
        case 'speed':
          onSetPlaybackRate(result.action.rate);
          break;
        case 'like_toggle':
          onToggleLike();
          break;
        case 'jump': {
          const el = document.getElementById(result.action.sectionId);
          el?.scrollIntoView({ behavior: 'smooth' });
          break;
        }
      }
    }

    window.requestAnimationFrame(() => {
      if (outputRef.current) {
        outputRef.current.scrollTop = outputRef.current.scrollHeight;
      }
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    executeCommand(cmdInput);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(history.length - 1, historyIdx + 1);
      setHistoryIdx(nextIdx);
      setCmdInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setCmdInput('');
        return;
      }
      const nextIdx = historyIdx - 1;
      setHistoryIdx(nextIdx);
      setCmdInput(history[nextIdx]);
    }
  };

  return (
    <section
      id="studio"
      className="relative scroll-mt-20 bg-[var(--vibe-bg-studio)] py-20 md:py-28 overflow-hidden"
    >
      {/* Dynamic cover-art ambient blooms */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full blur-[140px] opacity-[0.22] transition-colors duration-1000"
        style={{ backgroundColor: 'var(--vibe-hot)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 w-[520px] h-[420px] rounded-full blur-[150px] opacity-[0.20] transition-colors duration-1000"
        style={{ backgroundColor: 'var(--vibe-blue)' }}
      />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        {/* Section header + Atmosphere switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-[60ch]">
            <p className="font-mono text-xs md:text-sm tracking-[0.12em] text-[var(--vibe-accent)]">
              {`studio/${activeTrack.id.replace(/-/g, '_')}.tsx · ${themeSlug} · ${accentHex}`}
            </p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold text-[#F5F5F7] leading-[1.16]">
              Spin the playlist.{' '}
              <span className="wavy-underline-gold whitespace-nowrap">Shift the vibe</span>.
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3.5 max-w-[48ch]">
            <p className="text-sm md:text-base text-[#CBD2E6] leading-[1.68] lg:text-right">
              Switching theme or track updates the visuals, audio, and code simultaneously —{' '}
              <em>Starboy</em> for Night City, <em>Notion</em> for Golden Ember, and{' '}
              <em>Show Me Love</em> for Coral &amp; Ocean Twilight.
            </p>

            {/* Vibe Switcher */}
            <div
              role="group"
              aria-label="Color atmosphere mode"
              data-audio-control="true"
              className="inline-flex flex-wrap items-center gap-1 rounded-full bg-[var(--vibe-bg-base)] border border-[var(--vibe-border)] p-1"
            >
              {VIBE_OPTIONS.map((opt) => {
                const selected = vibeMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onSetVibeMode(opt.id)}
                    aria-pressed={selected}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[var(--vibe-accent)] text-[#07060B]'
                        : 'text-[#CBD2E6] hover:text-[var(--vibe-accent)]'
                    }`}
                  >
                    {opt.id === 'auto' && <SunMoon className="w-3 h-3" />}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main 2-column Vinyl Deck + Live Waveform */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Track Switcher + Cover Art + Vinyl + Vibe Swatches */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="vibe-surface rounded-3xl bg-[var(--vibe-bg-warm)] border border-[var(--vibe-hot)]/35 p-6 sm:p-8 flex flex-col justify-between flex-1 shadow-[0_24px_80px_-24px_rgba(229,9,56,0.28)]">
              {/* 3-track synced selector */}
              <div
                role="tablist"
                aria-label="Select soundtrack"
                data-audio-control="true"
                className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-6 rounded-2xl bg-[var(--vibe-bg-base)]/80 border border-[var(--vibe-border-warm)] p-1.5"
              >
                {tracks.map((track, idx) => {
                  const active = idx === trackIndex;
                  const trackVibeLabel =
                    track.vibe === 'city'
                      ? 'Night City'
                      : track.sundownPhase === 'golden'
                        ? 'Golden Ember'
                        : 'Coral·Dusk';
                  return (
                    <button
                      key={track.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => onSelectTrack(idx, true)}
                      className={`rounded-xl px-2.5 py-2 text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-[var(--vibe-accent)] text-[#07060B] shadow-md'
                          : 'text-[#CBD2E6] hover:bg-[var(--vibe-panel-warm)] hover:text-[#F5F5F7]'
                      }`}
                    >
                      <p
                        className={`font-mono text-[10px] font-bold uppercase tracking-[0.12em] ${
                          active ? 'text-[#07060B]/75' : 'text-[var(--vibe-blue-soft)]'
                        }`}
                      >
                        0{idx + 1} · {trackVibeLabel}
                      </p>
                      <p className="font-display text-xs sm:text-[13px] font-bold truncate">
                        {track.shortTitle}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Interactive Sleeve + Sliding Vinyl Disc */}
              <div className="relative flex items-center justify-center py-2">
                <button
                  type="button"
                  data-audio-control="true"
                  onClick={onTogglePlay}
                  aria-label={
                    isPlaying
                      ? `Pause ${activeTrack.title} vinyl record`
                      : `Play ${activeTrack.title} vinyl record`
                  }
                  className="group relative flex items-center justify-center cursor-pointer focus-visible:outline-[var(--vibe-accent)]"
                >
                  {/* Glossy vinyl record sliding out behind sleeve */}
                  <div
                    aria-hidden="true"
                    className={`hidden sm:flex items-center justify-center w-48 h-48 md:w-52 md:h-52 rounded-full border-2 border-[var(--vibe-border-blue)] bg-[radial-gradient(circle_at_center,#141724_0%,#07060B_52%,#111524_56%,#07060B_74%,#181A28_78%,#07060B_100%)] shadow-2xl transition-all duration-700 -ml-28 ${
                      isPlaying
                        ? 'translate-x-10 opacity-100 animate-spin'
                        : 'translate-x-2 opacity-90 group-hover:translate-x-6'
                    }`}
                    style={{ animationDuration: '6s' }}
                  >
                    <div
                      className="w-16 h-16 rounded-full border-2 border-[var(--vibe-accent)] flex items-center justify-center"
                      style={{
                        background:
                          'linear-gradient(135deg, var(--vibe-hot), var(--vibe-hero-top), var(--vibe-bg-base))',
                      }}
                    >
                      <div className="w-3.5 h-3.5 rounded-full bg-[var(--vibe-bg-base)] border border-[var(--vibe-accent)]/70" />
                    </div>
                  </div>

                  {/* Active Track Cover Art Sleeve */}
                  <div className="relative z-10 w-52 h-52 sm:w-56 sm:h-56 md:w-60 md:h-60 rounded-2xl overflow-hidden border-2 border-[var(--vibe-hot)]/75 shadow-[0_18px_50px_rgba(7,6,11,0.85)] order-first">
                    <TrackArtwork
                      track={activeTrack}
                      className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07060B]/70 via-transparent to-transparent flex items-end justify-between p-3.5">
                      <span className="relative z-10 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--vibe-accent)] bg-[var(--vibe-bg-base)]/92 px-2.5 py-1 rounded-full border border-[var(--vibe-accent)]/45 shadow-md">
                        {isPlaying ? 'Spinning' : 'Tap to Play'}
                      </span>
                      <span className="w-9 h-9 rounded-full bg-[var(--vibe-accent)] text-[#07060B] inline-flex items-center justify-center shadow-lg">
                        {isPlaying ? (
                          <Pause className="w-4 h-4 fill-current" />
                        ) : (
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                        )}
                      </span>
                    </div>
                  </div>
                </button>
              </div>

              {/* Track metadata + Like / Transport / Speed / Follow controls */}
              <div className="mt-6 pt-5 border-t border-[var(--vibe-border-warm)]">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--vibe-blue-soft)] truncate">
                      {activeTrack.album}
                    </p>
                    <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[var(--vibe-accent)] truncate">
                      {activeTrack.title}
                    </h3>
                    <p className="text-sm text-[#CBD2E6] truncate">{activeTrack.artist}</p>
                  </div>

                  <button
                    type="button"
                    data-audio-control="true"
                    onClick={onToggleLike}
                    aria-label={
                      liked
                        ? `Remove ${activeTrack.title} from favorites`
                        : `Like ${activeTrack.title}`
                    }
                    className={`w-10 h-10 rounded-full border inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                      liked
                        ? 'bg-[var(--vibe-hot)] border-[var(--vibe-hot-bright)] text-[#F5F5F7]'
                        : 'border-[var(--vibe-border-warm)] text-[#CBD2E6] hover:border-[var(--vibe-hot)] hover:text-[var(--vibe-hot-bright)]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Speed + Prev/Restart/Next + Follow row */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-1 rounded-full bg-[var(--vibe-bg-base)] border border-[var(--vibe-border-warm)] p-1">
                    {SPEED_OPTIONS.map((rate) => {
                      const active = playbackRate === rate;
                      return (
                        <button
                          key={rate}
                          type="button"
                          data-audio-control="true"
                          onClick={() => onSetPlaybackRate(rate)}
                          className={`px-2.5 py-1 rounded-full font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-[var(--vibe-accent)] text-[#07060B]'
                              : 'text-[#CBD2E6] hover:text-[var(--vibe-accent)]'
                          }`}
                        >
                          {rate}x
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      data-audio-control="true"
                      onClick={onPrevTrack}
                      aria-label="Previous track"
                      className="w-8 h-8 rounded-full border border-[var(--vibe-border-warm)] text-[#CBD2E6] hover:border-[var(--vibe-accent)] hover:text-[var(--vibe-accent)] inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <SkipBack className="w-3.5 h-3.5 fill-current" />
                    </button>
                    <button
                      type="button"
                      data-audio-control="true"
                      onClick={() => onSeek(0)}
                      disabled={!audioReady}
                      aria-label="Restart song"
                      className="w-8 h-8 rounded-full border border-[var(--vibe-border-warm)] text-[#CBD2E6] hover:border-[var(--vibe-accent)] hover:text-[var(--vibe-accent)] disabled:opacity-40 inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      data-audio-control="true"
                      onClick={onNextTrack}
                      aria-label="Next track"
                      className="w-8 h-8 rounded-full border border-[var(--vibe-border-warm)] text-[#CBD2E6] hover:border-[var(--vibe-accent)] hover:text-[var(--vibe-accent)] inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <SkipForward className="w-3.5 h-3.5 fill-current" />
                    </button>
                    <button
                      type="button"
                      onClick={handleCopySpotify}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--vibe-border-blue)] bg-[var(--vibe-panel-deep)] hover:border-[var(--vibe-blue-soft)] text-[#F5F5F7] px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer"
                    >
                      {copiedSpotify ? (
                        <Check className="w-3 h-3 text-[var(--vibe-accent)]" />
                      ) : (
                        <Copy className="w-3 h-3 text-[var(--vibe-blue-soft)]" />
                      )}
                      {copiedSpotify ? 'Copied' : `id:${spotify}`}
                    </button>
                    <a
                      href={`https://open.spotify.com/search/${encodeURIComponent(`${activeTrack.title} ${activeTrack.artist}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-[var(--vibe-accent)] hover:bg-[var(--vibe-accent-bright)] text-[#07060B] px-3 py-1.5 text-xs font-bold transition-colors"
                    >
                      Open
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Active Vibe Palette Strip (click to copy hex) */}
            <div className="vibe-surface rounded-2xl bg-[var(--vibe-panel-deep)] border border-[var(--vibe-border-blue)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9AA4C2]">
                  {resolvedVibe === 'sundown'
                    ? `${SUNDOWN_PHASE_LABELS[sundownPhase]} · Copy`
                    : 'Night City Palette · Copy'}
                </p>
                <div className="flex items-center gap-2">
                  <div
                    role="group"
                    aria-label="Jump to Sundown color phase"
                    data-audio-control="true"
                    className="inline-flex items-center gap-1.5"
                  >
                    {SUNDOWN_STAGE_DOTS.map((stage) => {
                      const active = resolvedVibe === 'sundown' && sundownPhase === stage.id;
                      return (
                        <button
                          key={stage.id}
                          type="button"
                          onClick={() => onSelectSundownPhase(stage.id)}
                          aria-label={`Switch to ${stage.label} theme and ${stage.song}`}
                          title={`${stage.label} · ${stage.song}`}
                          className={`w-4 h-4 rounded-full border transition-transform cursor-pointer ${
                            active
                              ? 'scale-125 border-[#F5F5F7]'
                              : 'border-white/30 opacity-75 hover:opacity-100 hover:scale-110'
                          }`}
                          style={{ backgroundColor: stage.color }}
                        />
                      );
                    })}
                  </div>
                  <Disc3
                    className={`w-3.5 h-3.5 text-[var(--vibe-accent)] ${isPlaying ? 'animate-spin' : ''}`}
                    style={{ animationDuration: '5s' }}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {swatches.map((swatch) => {
                  const isCopied = copiedHex === swatch.hex;
                  return (
                    <button
                      key={swatch.hex}
                      type="button"
                      onClick={() => handleCopyHex(swatch.hex)}
                      aria-label={`Copy ${swatch.name} color ${swatch.hex}`}
                      className="group text-left rounded-xl border border-[var(--vibe-border-blue)] hover:border-[var(--vibe-accent)] bg-[var(--vibe-bg-base)] p-2.5 transition-colors cursor-pointer"
                    >
                      <div
                        className="h-7 w-full rounded-lg border border-white/10 flex items-center justify-end pr-2"
                        style={{ backgroundColor: swatch.hex }}
                      >
                        {isCopied && (
                          <Check
                            className={`w-3.5 h-3.5 ${
                              swatch.textDark ? 'text-[#07060B]' : 'text-[#F5F5F7]'
                            }`}
                          />
                        )}
                      </div>
                      <p className="mt-2 font-mono text-[11px] font-bold text-[#F5F5F7]">
                        {isCopied ? 'Copied!' : swatch.hex}
                      </p>
                      <p className="text-[10px] text-[#9AA4C2] truncate">{swatch.name}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Interactive Waveform Scrubber + Chapter Queue */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="vibe-surface rounded-3xl bg-[var(--vibe-panel-deep)] border border-[var(--vibe-border-blue)] p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--vibe-blue-soft)]">
                      Interactive Waveform · Click to Seek
                    </p>
                    <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#F5F5F7]">
                      Live Chapter Queue · {activeTrack.shortTitle}
                    </h3>
                  </div>
                  <span className="font-mono text-sm font-bold text-[var(--vibe-accent)] tabular-nums">
                    {formatAudioTime(currentTime)} /{' '}
                    {audioReady ? formatAudioTime(duration) : activeTrack.defaultDurationLabel}
                  </span>
                </div>

                {/* Clickable 48-bar Tri-Color Waveform */}
                <div
                  role="group"
                  aria-label={`Interactive ${activeTrack.title} waveform scrubber`}
                  className="mt-6 h-20 rounded-2xl bg-[var(--vibe-bg-base)] border border-[var(--vibe-border-blue)] px-3 sm:px-4 flex items-center gap-[3px] sm:gap-1"
                >
                  {waveformBars.map((height, idx) => {
                    const barRatio = idx / waveformBars.length;
                    const played = barRatio <= progressRatio;
                    const fallbackDuration =
                      activeTrack.id === 'notion'
                        ? 195
                        : activeTrack.id === 'show-me-love'
                          ? 177
                          : 229;
                    const targetSec = duration > 0 ? barRatio * duration : barRatio * fallbackDuration;
                    const colorClass = played
                      ? idx < waveformBars.length * 0.35
                        ? 'bg-[var(--vibe-hot)]'
                        : idx < waveformBars.length * 0.7
                          ? 'bg-[var(--vibe-accent)]'
                          : 'bg-[var(--vibe-blue)]'
                      : 'bg-[var(--vibe-border-blue)] hover:bg-[#3A4F85]';

                    return (
                      <button
                        key={idx}
                        type="button"
                        data-audio-control="true"
                        onClick={() => onSeek(targetSec)}
                        aria-label={`Seek ${activeTrack.shortTitle} to ${formatAudioTime(targetSec)}`}
                        className={`flex-1 rounded-full transition-all duration-150 cursor-pointer ${colorClass} ${
                          isPlaying && Math.abs(barRatio - progressRatio) < 0.04
                            ? 'scale-y-125'
                            : ''
                        }`}
                        style={{
                          height: `${Math.max(18, Math.round(height * 78))}%`,
                        }}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Spotify Timestamp Cue Tracklist */}
              <ol className="mt-7 divide-y divide-[var(--vibe-border-blue)] border-t border-[var(--vibe-border-blue)]">
                {activeTrack.chapters.map((chapter, idx) => {
                  const isActive = idx === activeChapterIdx;
                  return (
                    <li key={chapter.id}>
                      <button
                        type="button"
                        data-audio-control="true"
                        onClick={() => {
                          onSeek(chapter.timeSec);
                          if (!isPlaying) onTogglePlay();
                        }}
                        className={`w-full py-3.5 px-3 flex items-center justify-between gap-4 text-left transition-colors rounded-xl cursor-pointer ${
                          isActive
                            ? 'bg-[var(--vibe-panel-warm)]/90 text-[var(--vibe-accent)]'
                            : 'hover:bg-[var(--vibe-panel)]/90 text-[#F5F5F7]'
                        }`}
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <span
                            className={`font-mono text-xs tabular-nums shrink-0 w-9 ${
                              isActive
                                ? 'text-[var(--vibe-hot-bright)] font-bold'
                                : 'text-[var(--vibe-blue-soft)]'
                            }`}
                          >
                            {formatAudioTime(chapter.timeSec)}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm sm:text-[15px] font-bold truncate">
                              {chapter.label}
                            </p>
                            <p className="text-xs text-[#9AA4C2] truncate">
                              {chapter.vibe}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <span className="hidden sm:inline font-mono text-[11px] text-[var(--vibe-blue-soft)]">
                            {chapter.mode}
                          </span>
                          <span
                            className={`w-7 h-7 rounded-full inline-flex items-center justify-center ${
                              isActive
                                ? 'bg-[var(--vibe-accent)] text-[#07060B]'
                                : 'bg-[var(--vibe-bg-base)] border border-[var(--vibe-border-blue)] text-[#CBD2E6]'
                            }`}
                          >
                            {isActive && isPlaying ? (
                              <Pause className="w-3 h-3 fill-current" />
                            ) : (
                              <Play className="w-3 h-3 fill-current ml-0.5" />
                            )}
                          </span>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>

        {/* Full-Width Interactive Coding Terminal */}
        <div className="vibe-surface mt-8 rounded-3xl overflow-hidden bg-[var(--vibe-bg-base)] border border-[var(--vibe-blue)]/40 shadow-[0_24px_70px_-22px_rgba(29,107,255,0.35)]">
          {/* Terminal title bar */}
          <div className="px-5 py-3.5 bg-[var(--vibe-panel-deep)] border-b border-[var(--vibe-border-blue)] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="w-3 h-3 rounded-full bg-[var(--vibe-hot)]" />
                <span className="w-3 h-3 rounded-full bg-[var(--vibe-accent)]" />
                <span className="w-3 h-3 rounded-full bg-[var(--vibe-blue)]" />
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F5F5F7]">
                <Terminal className="w-3.5 h-3.5 text-[var(--vibe-blue-soft)]" />
                {`akale7777@studio — ${themeSlug} (${activeTrack.shortTitle})`}
              </span>
            </div>

            {/* Quick clickable command chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto max-w-full">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  data-audio-control="true"
                  onClick={() => executeCommand(cmd)}
                  className="rounded-md bg-[var(--vibe-bg-base)] border border-[var(--vibe-border-blue)] hover:border-[var(--vibe-accent)] text-[#CBD2E6] hover:text-[var(--vibe-accent)] font-mono text-[11px] px-2.5 py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          {/* Terminal output log */}
          <div
            ref={outputRef}
            onClick={() => inputRef.current?.focus()}
            className="h-56 sm:h-64 overflow-y-auto px-5 py-4 font-mono text-xs sm:text-[13px] leading-[1.68] cursor-text"
          >
            <div className="text-[var(--vibe-blue-soft)] pb-1 border-b border-[var(--vibe-border-blue)]/50 mb-2">
              {`$ live_env = { song: '${activeTrack.shortTitle}', theme: '${themeLabel}', accent: '${accentHex}' }`}
            </div>
            {lines.map((line) => (
              <div key={line.id} className={`whitespace-pre-wrap break-words ${TERMINAL_TONES[line.tone]}`}>
                {line.text}
              </div>
            ))}
          </div>

          {/* Prompt input */}
          <form
            onSubmit={handleSubmit}
            className="px-5 py-3.5 bg-[var(--vibe-panel-deep)]/70 border-t border-[var(--vibe-border-blue)] flex items-center gap-3"
          >
            <label
              htmlFor="studio-terminal-input"
              className="font-mono text-xs sm:text-[13px] font-semibold text-[var(--vibe-accent)] whitespace-nowrap shrink-0"
            >
              akale7777 %
            </label>
            <input
              ref={inputRef}
              id="studio-terminal-input"
              type="text"
              value={cmdInput}
              onChange={(e) => setCmdInput(e.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
              spellCheck={false}
              placeholder="type 'next', 'track 2', 'vibe ember', 'vibe city', or 'help'..."
              className="flex-1 min-w-0 bg-transparent font-mono text-xs sm:text-[13px] text-[#F5F5F7] placeholder:text-[#667294] outline-none"
            />
            <button
              type="submit"
              data-audio-control="true"
              className="rounded-lg bg-[var(--vibe-accent)] hover:bg-[var(--vibe-accent-bright)] text-[#07060B] font-mono text-xs font-bold px-3.5 py-1.5 transition-colors shrink-0 cursor-pointer"
            >
              Run
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
