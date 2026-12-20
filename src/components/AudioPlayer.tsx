import {
  ChevronDown,
  Disc3,
  Heart,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  SunMoon,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useState } from 'react';
import {
  type AudioTrack,
  SUNDOWN_PHASE_LABELS,
  type SundownPhase,
  type VibeMode,
  type VibeTheme,
  calculateProgressPercent,
  formatAudioTime,
} from '../utils/audioLogic';
import { TrackArtwork } from './TrackArtwork';

interface AudioPlayerProps {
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
  liked: boolean;
  audioReady: boolean;
  audioError: string | null;
  onTogglePlay: () => void;
  onNextTrack: () => void;
  onPrevTrack: () => void;
  onCycleVibe: () => void;
  onToggleMute: () => void;
  onVolumeChange: (next: number) => void;
  onSeek: (nextSeconds: number) => void;
  onSetPlaybackRate: (rate: number) => void;
  onToggleLike: () => void;
}

const SPEED_CYCLE = [0.75, 1, 1.25] as const;

const SHORT_PHASE_LABELS: Record<SundownPhase, string> = {
  golden: 'Gold',
  coral: 'Coral',
  twilight: 'Dusk',
};

export function AudioPlayer({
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
  liked,
  audioReady,
  audioError,
  onTogglePlay,
  onNextTrack,
  onPrevTrack,
  onCycleVibe,
  onToggleMute,
  onVolumeChange,
  onSeek,
  onSetPlaybackRate,
  onToggleLike,
}: AudioPlayerProps) {
  const [collapsed, setCollapsed] = useState(false);
  const progress = calculateProgressPercent(currentTime, duration);

  const cycleSpeed = () => {
    const idx = SPEED_CYCLE.indexOf(playbackRate as (typeof SPEED_CYCLE)[number]);
    const next = SPEED_CYCLE[(idx + 1) % SPEED_CYCLE.length];
    onSetPlaybackRate(next);
  };

  const vibeChipLabel =
    vibeMode === 'auto'
      ? resolvedVibe === 'sundown'
        ? `Auto·${SHORT_PHASE_LABELS[sundownPhase]}`
        : 'Auto·City'
      : vibeMode === 'sundown'
        ? SUNDOWN_PHASE_LABELS[sundownPhase]
        : 'Night City';

  if (collapsed) {
    return (
      <div
        data-audio-control="true"
        className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-50"
      >
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          aria-label={`Expand ${activeTrack.title} Spotify player`}
          className="inline-flex items-center gap-2.5 rounded-full bg-[var(--vibe-bg-mid)]/95 backdrop-blur-md border border-[var(--vibe-accent)]/70 hover:border-[var(--vibe-hot)] text-[var(--vibe-accent)] px-4 py-2.5 shadow-2xl transition-colors cursor-pointer"
        >
          <Disc3
            className={`w-4 h-4 text-[var(--vibe-accent)] ${isPlaying ? 'animate-spin' : ''}`}
            style={{ animationDuration: '4s' }}
          />
          <span className="text-xs font-bold tracking-wide whitespace-nowrap">
            {activeTrack.shortTitle}
          </span>
        </button>
      </div>
    );
  }

  return (
    <aside
      data-audio-control="true"
      aria-label="Spotify-style background music player"
      className="fixed bottom-0 inset-x-0 z-50 bg-[var(--vibe-bg-base)]/96 backdrop-blur-xl border-t border-[var(--vibe-blue)]/35 px-3 sm:px-6 pt-2.5 sm:pt-3 pb-[max(0.625rem,env(safe-area-inset-bottom))] transition-colors duration-700"
    >
      <div className="mx-auto max-w-[1440px] flex items-center justify-between gap-2.5 sm:gap-6">
        {/* Left: Active cover art + track & artist + Like */}
        <div className="flex items-center gap-3 min-w-0 flex-1 md:flex-none md:w-[225px] lg:w-[280px] xl:w-[310px]">
          <a href="#studio" className="shrink-0" aria-label="Jump to interactive studio deck">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg overflow-hidden border border-[var(--vibe-hot)]/60 shadow-lg hover:border-[var(--vibe-accent)] transition-colors">
              <TrackArtwork track={activeTrack} className="w-full h-full" />
            </div>
          </a>

          <div className="min-w-0 leading-tight flex-1">
            <div className="flex items-center gap-2">
              <p className="text-[13px] sm:text-sm font-bold text-[var(--vibe-accent)] truncate">
                {activeTrack.title}
              </p>
              <div
                aria-hidden="true"
                className="flex items-end gap-[2px] h-3 w-3.5 shrink-0"
              >
                <span
                  className={`w-[2.5px] rounded-full bg-[var(--vibe-blue-soft)] ${
                    isPlaying ? 'h-full eq-bar-active' : 'h-[30%] opacity-65'
                  }`}
                />
                <span
                  className={`w-[2.5px] rounded-full bg-[var(--vibe-accent)] ${
                    isPlaying ? 'h-full eq-bar-active-2' : 'h-[60%] opacity-65'
                  }`}
                />
                <span
                  className={`w-[2.5px] rounded-full bg-[var(--vibe-hot)] ${
                    isPlaying ? 'h-full eq-bar-active-3' : 'h-[40%] opacity-65'
                  }`}
                />
              </div>
            </div>
            <p className="text-[11px] sm:text-xs text-[#9AA3BC] truncate">
              {activeTrack.artist}
            </p>
            {audioError && (
              <p className="text-[10px] text-[var(--vibe-hot-bright)] truncate">{audioError}</p>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleLike}
            aria-label={liked ? `Unlike ${activeTrack.title}` : `Like ${activeTrack.title}`}
            aria-pressed={liked}
            className={`hidden sm:inline-flex w-8 h-8 rounded-full items-center justify-center transition-colors shrink-0 cursor-pointer ${
              liked
                ? 'text-[var(--vibe-hot-bright)]'
                : 'text-[#9AA3BC] hover:text-[var(--vibe-hot-bright)]'
            }`}
          >
            <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Center: Prev / Play / Next transport + vibe-gradient progress bar */}
        <div className="flex md:flex-1 md:max-w-[540px] flex-col items-center gap-1.5">
          <div className="flex items-center gap-2 sm:gap-3.5">
            <button
              type="button"
              onClick={onPrevTrack}
              aria-label="Previous track"
              className="w-7 h-7 items-center justify-center rounded-full text-[#9AA3BC] hover:text-[var(--vibe-accent)] inline-flex transition-colors cursor-pointer"
            >
              <SkipBack className="w-4 h-4 fill-current" />
            </button>

            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={
                isPlaying
                  ? `Pause ${activeTrack.title}`
                  : `Play ${activeTrack.title}`
              }
              aria-pressed={isPlaying}
              className="w-9 h-9 rounded-full bg-[var(--vibe-accent)] hover:bg-[var(--vibe-accent-bright)] text-[#07060B] inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current ml-0.5" />
              )}
            </button>

            <button
              type="button"
              onClick={onNextTrack}
              aria-label="Next track"
              className="w-7 h-7 items-center justify-center rounded-full text-[#9AA3BC] hover:text-[var(--vibe-accent)] inline-flex transition-colors cursor-pointer"
            >
              <SkipForward className="w-4 h-4 fill-current" />
            </button>

            <span className="hidden md:inline font-mono text-[11px] text-[#CDD2E0] tabular-nums whitespace-nowrap shrink-0 ml-1">
              {formatAudioTime(currentTime)} /{' '}
              {audioReady ? formatAudioTime(duration) : activeTrack.defaultDurationLabel}
            </span>
          </div>

          <div className="hidden md:flex items-center gap-2 w-full">
            <div className="relative flex-1 flex items-center">
              <div className="pointer-events-none absolute left-0 right-0 h-1 rounded-full bg-[var(--vibe-border-blue)] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[var(--vibe-hot)] via-[var(--vibe-accent)] to-[var(--vibe-blue)] transition-[width] duration-150"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <input
                type="range"
                min={0}
                max={duration > 0 ? duration : 100}
                step={0.1}
                value={duration > 0 ? Math.min(currentTime, duration) : 0}
                onChange={(e) => onSeek(Number(e.target.value))}
                disabled={!audioReady}
                aria-label="Seek background music"
                className="spotify-slider relative z-10 w-full h-3"
              />
            </div>
          </div>
        </div>

        {/* Right: Vibe Switch + Speed + Volume + collapse */}
        <div className="flex items-center justify-end gap-1.5 sm:gap-2 md:w-[225px] lg:w-[290px] xl:w-[320px] shrink-0">
          <button
            type="button"
            onClick={onCycleVibe}
            aria-label={`Cycle atmosphere vibe and soundtrack (currently ${vibeChipLabel})`}
            className="hidden lg:inline-flex items-center gap-1 rounded-md border border-[var(--vibe-border-blue)] hover:border-[var(--vibe-accent)] bg-[var(--vibe-panel-deep)] text-[var(--vibe-blue-soft)] hover:text-[var(--vibe-accent)] font-mono text-[10px] font-bold px-2 py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <SunMoon className="w-3 h-3" />
            <span>{vibeChipLabel}</span>
          </button>

          <button
            type="button"
            onClick={cycleSpeed}
            aria-label={`Change playback speed (currently ${playbackRate}x)`}
            className="hidden sm:inline-flex items-center justify-center rounded-md border border-[var(--vibe-border-blue)] hover:border-[var(--vibe-accent)] bg-[var(--vibe-panel-deep)] text-[var(--vibe-accent)] font-mono text-[11px] font-bold px-2 py-1 transition-colors cursor-pointer"
          >
            {playbackRate}x
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
            className="w-8 h-8 rounded-full text-[#CDD2E0] hover:text-[var(--vibe-accent)] hover:bg-[var(--vibe-panel-deep)] inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-4 h-4 text-[var(--vibe-hot-bright)]" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>

          <div className="relative hidden md:flex items-center w-14 lg:w-20">
            <div className="pointer-events-none absolute left-0 right-0 h-1 rounded-full bg-[var(--vibe-border-blue)] overflow-hidden">
              <div
                className="h-full bg-[var(--vibe-accent)]"
                style={{ width: `${(isMuted ? 0 : volume) * 100}%` }}
              />
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={isMuted ? 0 : volume}
              onChange={(e) => onVolumeChange(Number(e.target.value))}
              aria-label="Background music volume"
              className="spotify-slider relative z-10 w-full h-3"
            />
          </div>

          <button
            type="button"
            onClick={() => setCollapsed(true)}
            aria-label="Minimize music player"
            className="w-8 h-8 rounded-full text-[#9AA3BC] hover:text-[#F5F5F7] hover:bg-[var(--vibe-panel-deep)] inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
