import { ArrowDownRight, ArrowUpRight, Pause, Play, SunMoon } from 'lucide-react';
import { CHAPTER_TRACKS } from '../data/codeSnippets';
import { PROFILE_AVATAR } from '../data/profile';
import type { ProfileSettings } from '../types/portfolio';
import {
  type AudioTrack,
  SUNDOWN_PHASE_LABELS,
  type SundownPhase,
  type VibeMode,
  type VibeTheme,
  getThemeSlug,
} from '../utils/audioLogic';
import { cleanSocialHandle } from '../utils/portfolioLogic';
import { CodeBioCard } from './CodeBioCard';
import { TrackArtwork } from './TrackArtwork';

interface HeroSectionProps {
  profile: ProfileSettings;
  activeTrack: AudioTrack;
  vibeMode: VibeMode;
  resolvedVibe: VibeTheme;
  sundownPhase: SundownPhase;
  isPlaying: boolean;
  currentTime: number;
  volume: number;
  playbackRate: number;
  liked: boolean;
  onTogglePlay: () => void;
  onCycleVibe: () => void;
}

export function HeroSection({
  profile,
  activeTrack,
  vibeMode,
  resolvedVibe,
  sundownPhase,
  isPlaying,
  currentTime,
  volume,
  playbackRate,
  liked,
  onTogglePlay,
  onCycleVibe,
}: HeroSectionProps) {
  const insta = cleanSocialHandle(profile.instagramHandle);
  const snap = cleanSocialHandle(profile.snapchatHandle);
  const spotify = cleanSocialHandle(profile.spotifyHandle);

  const phaseText =
    resolvedVibe === 'sundown' ? SUNDOWN_PHASE_LABELS[sundownPhase] : 'Night City';
  const vibeLabel =
    vibeMode === 'auto' ? `Auto · ${phaseText}` : phaseText;
  const themeSlug = getThemeSlug(resolvedVibe, sundownPhase);

  return (
    <section
      id="top"
      className="relative pt-10 pb-16 md:pt-14 md:pb-22 overflow-hidden transition-colors duration-1000"
      style={{
        background:
          'linear-gradient(to bottom, var(--vibe-hero-top), var(--vibe-hero-mid), var(--vibe-bg-base))',
      }}
    >
      {/* Subtle blended cover art peeking behind the hero atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none hidden lg:block absolute right-0 top-0 h-full w-[52%] opacity-[0.24] mix-blend-screen [mask-image:linear-gradient(to_left,rgba(0,0,0,0.9),transparent)]"
      >
        <TrackArtwork track={activeTrack} className="w-full h-full object-top" />
      </div>

      {/* Dynamic Night City / Evening Beach Sundown atmospheric glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-[8%] w-[640px] h-[380px] rounded-full blur-[150px] opacity-[0.45] transition-colors duration-1000"
        style={{ backgroundColor: 'var(--vibe-hot)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-[4%] w-[520px] h-[400px] rounded-full blur-[140px] opacity-[0.30] transition-colors duration-1000"
        style={{ backgroundColor: 'var(--vibe-blue)' }}
      />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden ring-2 ring-[var(--vibe-accent)] shadow-[0_0_24px_rgba(245,206,27,0.28)] bg-[var(--vibe-bg-base)] shrink-0">
                <img
                  src={PROFILE_AVATAR}
                  alt={`${profile.displayName} portrait`}
                  className="w-full h-full object-cover scale-[1.08]"
                />
              </div>
              <p className="inline-flex items-start sm:items-center gap-2 font-mono text-xs md:text-sm uppercase tracking-[0.2em] text-[var(--vibe-accent-bright)]">
                <span aria-hidden="true" className="text-[var(--vibe-blue-soft)] shrink-0 mt-0.5 sm:mt-0">
                  ●
                </span>
                <span>Middle Schooler · AI App Dev · Maker</span>
              </p>
            </div>

            {/* Wordmark */}
            <h1 className="mt-4 font-display font-extrabold text-[clamp(3.3rem,8.4vw,6.8rem)] leading-[0.95] text-[var(--vibe-accent)] drop-shadow-[0_10px_28px_rgba(7,6,11,0.45)] transition-colors duration-1000">
              <span className="wavy-underline">{profile.displayName}</span>
              <span className="text-[var(--vibe-blue-soft)]">.</span>
            </h1>

            <p className="mt-7 text-lg md:text-[21px] text-[#F5F5F7] max-w-[54ch] leading-[1.58]">
              {profile.tagline} Building real systems with Google Gemini Studio, Claude Code,
              Cursor, 3D printing, and MakeX robotics.
            </p>

            <p className="mt-4 font-mono text-xs md:text-sm text-[#D6DEF5]">
              IG @{insta} · Snap {snap} · Spotify {spotify}
            </p>

            {/* Primary action bar: Play + Open Deck + Vibe Cycle + Instagram + Archive */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <button
                type="button"
                data-audio-control="true"
                onClick={onTogglePlay}
                aria-label={isPlaying ? `Pause ${activeTrack.title}` : `Play ${activeTrack.title}`}
                aria-pressed={isPlaying}
                className="w-14 h-14 rounded-full bg-[var(--vibe-accent)] hover:bg-[var(--vibe-accent-bright)] hover:scale-[1.05] text-[#07060B] inline-flex items-center justify-center shadow-2xl transition-all cursor-pointer shrink-0"
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6 fill-current" />
                ) : (
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                )}
              </button>

              <a
                href="#studio"
                className="inline-flex items-center gap-2.5 rounded-full border border-[var(--vibe-hot)]/70 hover:border-[var(--vibe-accent)] bg-[var(--vibe-bg-base)]/80 pr-5 pl-1.5 py-1.5 text-[#F5F5F7] hover:text-[var(--vibe-accent)] font-semibold text-sm transition-colors"
              >
                <div className="w-8 h-8 rounded-full overflow-hidden border border-[var(--vibe-hot)]/70 shrink-0">
                  <TrackArtwork track={activeTrack} className="w-full h-full" />
                </div>
                <span>{activeTrack.shortTitle} · Deck</span>
              </a>

              <button
                type="button"
                data-audio-control="true"
                onClick={onCycleVibe}
                aria-label={`Switch atmosphere vibe and soundtrack (currently ${vibeLabel})`}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--vibe-accent)]/60 hover:border-[var(--vibe-accent-bright)] bg-[var(--vibe-bg-base)]/70 text-[var(--vibe-accent)] font-mono font-semibold text-xs sm:text-[13px] px-4 py-3 transition-colors cursor-pointer"
              >
                <SunMoon className="w-4 h-4 shrink-0" />
                <span>Vibe: {vibeLabel}</span>
              </button>

              <a
                href={`https://www.instagram.com/${encodeURIComponent(insta)}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--vibe-blue-soft)]/70 hover:border-[var(--vibe-accent)] hover:text-[var(--vibe-accent)] bg-[var(--vibe-bg-mid)]/65 text-[#F5F5F7] font-semibold text-sm px-5 py-3 transition-colors"
              >
                Instagram
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full border border-[#F5F5F7]/30 hover:border-[var(--vibe-hot-bright)] bg-[var(--vibe-bg-base)]/65 text-[#F5F5F7] font-semibold text-sm px-5 py-3 transition-colors"
              >
                Archive
                <ArrowDownRight className="w-4 h-4 text-[var(--vibe-accent)]" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <CodeBioCard
              activeTrack={activeTrack}
              vibeMode={vibeMode}
              resolvedVibe={resolvedVibe}
              sundownPhase={sundownPhase}
              isPlaying={isPlaying}
              currentTime={currentTime}
              volume={volume}
              playbackRate={playbackRate}
              liked={liked}
            />
          </div>
        </div>

        {/* Spotify-style interactive Chapter Tracklist */}
        <div className="mt-14 pt-8 border-t border-[#F5F5F7]/15">
          <div className="flex items-baseline justify-between gap-4 mb-4">
            <h2 className="font-display text-lg md:text-xl font-bold text-[var(--vibe-accent)]">
              Featured Chapters
            </h2>
            <span className="font-mono text-xs text-[#D6DEF5]/80">
              01 — 04 · jump to section
            </span>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
            {CHAPTER_TRACKS.map((track) => (
              <li key={track.index}>
                <a
                  href={track.href}
                  className="group flex items-center justify-between gap-4 rounded-xl px-4 py-3.5 hover:bg-[var(--vibe-bg-mid)]/75 border border-transparent hover:border-[var(--vibe-blue)]/35 transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`font-mono text-sm font-bold tabular-nums w-6 shrink-0 ${
                        track.accent === 'spotify'
                          ? 'text-[var(--vibe-blue-soft)]'
                          : 'text-[var(--vibe-accent)]'
                      }`}
                    >
                      {track.index}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display font-semibold text-base md:text-lg text-[#F5F5F7] group-hover:text-[var(--vibe-accent)] transition-colors truncate">
                        {track.title}
                      </p>
                      <p className="text-xs md:text-[13px] text-[#CDD2E0]/80 truncate">
                        {track.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="hidden sm:flex items-center gap-4 shrink-0 font-mono text-xs">
                    <span className="text-[#9AA3BC] group-hover:text-[var(--vibe-blue-soft)] transition-colors">
                      {`${themeSlug}/${track.filePath.split('/').pop()}`}
                    </span>
                    <span className="text-[var(--vibe-accent)] tabular-nums">{track.tag}</span>
                  </div>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
