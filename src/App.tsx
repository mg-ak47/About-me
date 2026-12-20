import { useCallback, useEffect, useRef, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { AudioPlayer } from './components/AudioPlayer';
import { ContactSection } from './components/ContactSection';
import { DiplomacySection } from './components/DiplomacySection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MakerVentureSection } from './components/MakerVentureSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { RoboticsSection } from './components/RoboticsSection';
import { SkillsSection } from './components/SkillsSection';
import { StarboyStudioSection } from './components/StarboyStudioSection';
import { WaveDivider, WaveRibbon } from './components/WaveDivider';
import { WebSystemsSection } from './components/WebSystemsSection';
import { DEFAULT_PROFILE, PROJECTS } from './data/profile';
import type {
  ContactReceipt,
  ProjectCategory,
  ProjectItem,
} from './types/portfolio';
import {
  PLAYLIST_TRACKS,
  type SundownPhase,
  type VibeMode,
  type VibeTheme,
  clampUnit,
  getThemeSlug,
  getTrackIndexForTheme,
} from './utils/audioLogic';

const RECEIPTS_STORAGE_KEY = 'akale7777_receipts_v2';
const LEGACY_LIKED_STORAGE_KEY = 'akale7777_starboy_liked_v1';
const LIKED_TRACKS_STORAGE_KEY = 'akale7777_liked_tracks_v1';
const SUNDOWN_SHIFT_INTERVAL_MS = 5200;

interface AtmosphereStep {
  vibe: VibeTheme;
  phase: SundownPhase;
}

const AUTO_SEQUENCE: AtmosphereStep[] = [
  { vibe: 'city', phase: 'golden' },
  { vibe: 'sundown', phase: 'golden' },
  { vibe: 'sundown', phase: 'coral' },
  { vibe: 'sundown', phase: 'twilight' },
];

const SUNDOWN_PHASES: SundownPhase[] = ['golden', 'coral', 'twilight'];

function readStoredReceipts(): ContactReceipt[] {
  try {
    const raw = window.localStorage.getItem(RECEIPTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readStoredLikes(): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(LIKED_TRACKS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return parsed as Record<string, boolean>;
      }
    }
    const legacy = window.localStorage.getItem(LEGACY_LIKED_STORAGE_KEY);
    if (legacy === 'true') {
      return { starboy: true };
    }
  } catch {
    // Ignore restricted-mode storage errors
  }
  return {};
}

export default function App() {
  const profile = DEFAULT_PROFILE;
  const [receipts, setReceipts] = useState<ContactReceipt[]>(() => readStoredReceipts());
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Playlist & multi-stage atmosphere state
  const [trackIndex, setTrackIndex] = useState<number>(0);
  const activeTrack = PLAYLIST_TRACKS[trackIndex] ?? PLAYLIST_TRACKS[0];
  const [vibeMode, setVibeMode] = useState<VibeMode>('auto');
  const [autoStepIdx, setAutoStepIdx] = useState<number>(0);
  const [manualSundownPhase, setManualSundownPhase] = useState<SundownPhase>('golden');

  const currentAutoStep = AUTO_SEQUENCE[autoStepIdx % AUTO_SEQUENCE.length];
  const resolvedVibe: VibeTheme = vibeMode === 'auto' ? currentAutoStep.vibe : vibeMode;
  const sundownPhase: SundownPhase =
    vibeMode === 'auto' ? currentAutoStep.phase : manualSundownPhase;
  const themeSlug = getThemeSlug(resolvedVibe, sundownPhase);

  // Real HTML5 audio state shared across Hero, Studio, and bottom Spotify dock
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userPausedRef = useRef(false);
  const shouldAutoPlayOnLoadRef = useRef(false);
  const isFirstTrackMountRef = useRef(true);
  const playbackRateRef = useRef(1);
  const volumeRef = useRef(activeTrack.defaultVolume);
  const isMutedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState<number>(activeTrack.defaultVolume);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>(() => readStoredLikes());
  const [audioReady, setAudioReady] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  const liked = Boolean(likedMap[activeTrack.id]);

  useEffect(() => {
    document.title = `${profile.displayName}.ai — AI App Developer, Maker & Middle Schooler`;
  }, [profile.displayName]);

  // Sync resolved vibe & sundown phase onto <html data-vibe="..." data-sundown-phase="...">
  useEffect(() => {
    document.documentElement.dataset.vibe = resolvedVibe;
    document.documentElement.dataset.sundownPhase = sundownPhase;
  }, [resolvedVibe, sundownPhase]);

  // Smooth multi-stage color cycling in both 'auto' (City -> 3 Sundown hues) and 'sundown' (3 Sundown hues)
  useEffect(() => {
    if (vibeMode === 'city') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      if (vibeMode === 'auto') {
        setAutoStepIdx((prev) => (prev + 1) % AUTO_SEQUENCE.length);
      } else {
        setManualSundownPhase((prev) => {
          const idx = SUNDOWN_PHASES.indexOf(prev);
          return SUNDOWN_PHASES[(idx + 1) % SUNDOWN_PHASES.length];
        });
      }
    }, SUNDOWN_SHIFT_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [vibeMode, trackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volumeRef.current;
    audio.muted = isMutedRef.current;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleLoaded = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
        setAudioReady(true);
      }
      setAudioError(null);
    };
    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleError = () => {
      setAudioReady(false);
      setIsPlaying(false);
      setAudioError('Could not load background audio.');
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('loadedmetadata', handleLoaded);
    audio.addEventListener('canplay', handleLoaded);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('error', handleError);

    // Attempt autoplay gracefully; if blocked, unlock on first non-audio user gesture
    let unlockRemoved = false;
    const removeUnlockListeners = () => {
      if (unlockRemoved) return;
      unlockRemoved = true;
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };

    const handleFirstGesture = (event: Event) => {
      if (userPausedRef.current) {
        removeUnlockListeners();
        return;
      }
      const target = event.target as HTMLElement | null;
      if (target && target.closest('[data-audio-control="true"]')) {
        removeUnlockListeners();
        return;
      }
      audio
        .play()
        .then(() => {
          setAudioError(null);
          removeUnlockListeners();
        })
        .catch(() => {
          // Wait for explicit play click
        });
    };

    audio
      .play()
      .then(() => {
        setAudioError(null);
      })
      .catch(() => {
        window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
        window.addEventListener('keydown', handleFirstGesture);
      });

    return () => {
      removeUnlockListeners();
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('loadedmetadata', handleLoaded);
      audio.removeEventListener('canplay', handleLoaded);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('error', handleError);
    };
  }, []);

  // Reload and resume audio cleanly whenever activeTrack.src changes
  useEffect(() => {
    if (isFirstTrackMountRef.current) {
      isFirstTrackMountRef.current = false;
      return;
    }
    const audio = audioRef.current;
    if (!audio) return;

    audio.load();
    audio.volume = volumeRef.current;
    audio.muted = isMutedRef.current;
    audio.playbackRate = playbackRateRef.current;

    if (shouldAutoPlayOnLoadRef.current) {
      shouldAutoPlayOnLoadRef.current = false;
      userPausedRef.current = false;
      audio
        .play()
        .then(() => setAudioError(null))
        .catch(() => {
          setAudioError('Tap play to start the new track.');
        });
    }
  }, [activeTrack.src]);

  const switchTrackOnly = useCallback(
    (nextRawIndex: number, forcePlay?: boolean) => {
      const normalized =
        ((nextRawIndex % PLAYLIST_TRACKS.length) + PLAYLIST_TRACKS.length) %
        PLAYLIST_TRACKS.length;
      const audio = audioRef.current;
      const wasPlaying = audio ? !audio.paused : false;
      const resume = forcePlay ?? wasPlaying;

      if (normalized === trackIndex) {
        if (forcePlay && audio && audio.paused) {
          userPausedRef.current = false;
          audio.play().catch(() => {
            setAudioError('Tap play again to start audio.');
          });
        }
        return;
      }

      shouldAutoPlayOnLoadRef.current = resume;
      setCurrentTime(0);
      setDuration(0);
      setAudioReady(false);
      setAudioError(null);
      setTrackIndex(normalized);
    },
    [trackIndex]
  );

  // Changing the song simultaneously switches the theme & sundown phase
  const handleSelectTrack = useCallback(
    (nextRawIndex: number, forcePlay?: boolean) => {
      const normalized =
        ((nextRawIndex % PLAYLIST_TRACKS.length) + PLAYLIST_TRACKS.length) %
        PLAYLIST_TRACKS.length;
      const targetTrack = PLAYLIST_TRACKS[normalized];
      const targetPhase: SundownPhase = targetTrack.sundownPhase ?? 'golden';

      if (targetTrack.vibe === 'sundown') {
        const seqIdx = AUTO_SEQUENCE.findIndex(
          (s) => s.vibe === 'sundown' && s.phase === targetPhase
        );
        setAutoStepIdx(seqIdx >= 0 ? seqIdx : 1);
        setManualSundownPhase(targetPhase);
        setVibeMode((prev) => (prev === 'auto' ? 'auto' : 'sundown'));
      } else {
        setAutoStepIdx(0);
        setVibeMode((prev) => (prev === 'auto' ? 'auto' : 'city'));
      }

      switchTrackOnly(normalized, forcePlay);
    },
    [switchTrackOnly]
  );

  const handleNextTrack = useCallback(() => {
    handleSelectTrack(trackIndex + 1);
  }, [handleSelectTrack, trackIndex]);

  const handlePrevTrack = useCallback(() => {
    handleSelectTrack(trackIndex - 1);
  }, [handleSelectTrack, trackIndex]);

  // Changing the theme simultaneously switches the active track
  const handleSetVibeMode = useCallback(
    (nextMode: VibeMode) => {
      if (nextMode === 'city') {
        setVibeMode('city');
        setAutoStepIdx(0);
        switchTrackOnly(getTrackIndexForTheme('city'));
        return;
      }

      if (nextMode === 'sundown') {
        const targetPhase: SundownPhase =
          resolvedVibe === 'city' ? 'golden' : sundownPhase;
        const seqIdx = AUTO_SEQUENCE.findIndex(
          (s) => s.vibe === 'sundown' && s.phase === targetPhase
        );
        setVibeMode('sundown');
        setManualSundownPhase(targetPhase);
        if (seqIdx >= 0) setAutoStepIdx(seqIdx);
        switchTrackOnly(getTrackIndexForTheme('sundown', targetPhase));
        return;
      }

      // Entering 'auto' keeps current step aligned with current track
      setVibeMode('auto');
      const activePhase = activeTrack.sundownPhase ?? 'golden';
      const alignedIdx = AUTO_SEQUENCE.findIndex(
        (s) =>
          s.vibe === activeTrack.vibe &&
          (activeTrack.vibe === 'city' || s.phase === activePhase)
      );
      if (alignedIdx >= 0) setAutoStepIdx(alignedIdx);
    },
    [activeTrack.sundownPhase, activeTrack.vibe, resolvedVibe, sundownPhase, switchTrackOnly]
  );

  // Clicking Terracotta Gold / Coral Horizon / Ocean Twilight simultaneously switches the song
  const handleSelectSundownPhase = useCallback(
    (phase: SundownPhase) => {
      setVibeMode('sundown');
      setManualSundownPhase(phase);
      const seqIdx = AUTO_SEQUENCE.findIndex((s) => s.vibe === 'sundown' && s.phase === phase);
      if (seqIdx >= 0) setAutoStepIdx(seqIdx);
      switchTrackOnly(getTrackIndexForTheme('sundown', phase));
    },
    [switchTrackOnly]
  );

  // Hero / AudioPlayer single-button vibe cycler: moves cleanly across Terracotta Gold (Notion) -> Coral Horizon (Show Me Love) -> Night City (Starboy) -> Auto Shift
  const handleCycleAtmosphere = useCallback(() => {
    if (vibeMode === 'auto') {
      handleSelectSundownPhase('golden');
      return;
    }
    if (vibeMode === 'sundown' && manualSundownPhase === 'golden') {
      handleSelectSundownPhase('coral');
      return;
    }
    if (vibeMode === 'sundown' && manualSundownPhase === 'coral') {
      handleSelectSundownPhase('twilight');
      return;
    }
    if (vibeMode === 'sundown') {
      handleSetVibeMode('city');
      return;
    }
    handleSetVibeMode('auto');
  }, [handleSelectSundownPhase, handleSetVibeMode, manualSundownPhase, vibeMode]);

  const handleTogglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      userPausedRef.current = false;
      audio
        .play()
        .then(() => setAudioError(null))
        .catch(() => {
          setAudioError('Tap play again to start audio.');
        });
    } else {
      userPausedRef.current = true;
      audio.pause();
    }
  }, []);

  const handleToggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);
  }, []);

  const handleVolumeChange = useCallback((next: number) => {
    const clamped = clampUnit(next);
    const audio = audioRef.current;
    volumeRef.current = clamped;
    isMutedRef.current = clamped === 0;
    if (audio) {
      audio.volume = clamped;
      audio.muted = clamped === 0;
    }
    setVolume(clamped);
    setIsMuted(clamped === 0);
  }, []);

  const handleSeek = useCallback((nextSeconds: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(nextSeconds)) return;
    const bounded = Math.max(0, Math.min(nextSeconds, audio.duration || nextSeconds));
    audio.currentTime = bounded;
    setCurrentTime(bounded);
  }, []);

  const handleSetPlaybackRate = useCallback((rate: number) => {
    const allowed = [0.75, 1, 1.25];
    if (!allowed.includes(rate)) return;
    playbackRateRef.current = rate;
    const audio = audioRef.current;
    if (audio) {
      audio.playbackRate = rate;
    }
    setPlaybackRate(rate);
  }, []);

  const handleToggleLike = useCallback(() => {
    const trackId = activeTrack.id;
    setLikedMap((prev) => {
      const updated = { ...prev, [trackId]: !prev[trackId] };
      try {
        window.localStorage.setItem(LIKED_TRACKS_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore restricted-mode storage errors
      }
      return updated;
    });
  }, [activeTrack.id]);

  const handleAddReceipt = (receipt: ContactReceipt) => {
    const updated = [receipt, ...receipts].slice(0, 10);
    setReceipts(updated);
    try {
      window.localStorage.setItem(RECEIPTS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore restricted-mode errors gracefully
    }
  };

  return (
    <div className="vibe-transition min-h-screen flex flex-col bg-[var(--vibe-bg-base)] text-[#F5F5F7] overflow-x-clip">
      <audio
        ref={audioRef}
        src={activeTrack.src}
        loop
        preload="auto"
      />

      <Navbar brandName={profile.displayName} instagramHandle={profile.instagramHandle} />

      <main className="flex-1">
        <HeroSection
          profile={profile}
          activeTrack={activeTrack}
          vibeMode={vibeMode}
          resolvedVibe={resolvedVibe}
          sundownPhase={sundownPhase}
          isPlaying={isPlaying}
          currentTime={currentTime}
          volume={volume}
          playbackRate={playbackRate}
          liked={liked}
          onTogglePlay={handleTogglePlay}
          onCycleVibe={handleCycleAtmosphere}
        />

        <WaveRibbon
          activeTrack={activeTrack}
          resolvedVibe={resolvedVibe}
          sundownPhase={sundownPhase}
        />

        <StarboyStudioSection
          profile={profile}
          tracks={PLAYLIST_TRACKS}
          trackIndex={trackIndex}
          activeTrack={activeTrack}
          vibeMode={vibeMode}
          resolvedVibe={resolvedVibe}
          sundownPhase={sundownPhase}
          isPlaying={isPlaying}
          isMuted={isMuted}
          volume={volume}
          currentTime={currentTime}
          duration={duration}
          playbackRate={playbackRate}
          audioReady={audioReady}
          liked={liked}
          onTogglePlay={handleTogglePlay}
          onSelectTrack={handleSelectTrack}
          onNextTrack={handleNextTrack}
          onPrevTrack={handlePrevTrack}
          onSetVibeMode={handleSetVibeMode}
          onSelectSundownPhase={handleSelectSundownPhase}
          onToggleMute={handleToggleMute}
          onVolumeChange={handleVolumeChange}
          onSeek={handleSeek}
          onSetPlaybackRate={handleSetPlaybackRate}
          onToggleLike={handleToggleLike}
        />

        <WaveDivider
          topColor="var(--vibe-bg-studio)"
          bottomColor="var(--vibe-bg-mid)"
          accentColor="var(--vibe-wave-accent)"
          crestColor="var(--vibe-wave-crest)"
          heightClass="h-14 md:h-20"
        />

        <WebSystemsSection themeSlug={themeSlug} />

        <WaveDivider
          topColor="var(--vibe-bg-mid)"
          bottomColor="var(--vibe-bg-warm)"
          accentColor="var(--vibe-wave-accent)"
          crestColor="var(--vibe-wave-crest)"
        />

        <MakerVentureSection themeSlug={themeSlug} />

        <WaveDivider
          topColor="var(--vibe-bg-warm)"
          bottomColor="var(--vibe-bg-studio)"
          accentColor="var(--vibe-wave-crest)"
          crestColor="var(--vibe-wave-accent)"
          flip
        />

        <RoboticsSection themeSlug={themeSlug} />

        <WaveDivider
          topColor="var(--vibe-bg-studio)"
          bottomColor="var(--vibe-bg-base)"
          accentColor="var(--vibe-wave-accent)"
          crestColor="var(--vibe-wave-crest)"
        />

        <DiplomacySection themeSlug={themeSlug} />

        <WaveDivider
          topColor="var(--vibe-bg-base)"
          bottomColor="var(--vibe-bg-mid)"
          accentColor="var(--vibe-wave-crest)"
          crestColor="var(--vibe-wave-accent)"
          flip
        />

        <ProjectsSection
          projects={PROJECTS}
          activeCategory={activeCategory}
          themeSlug={themeSlug}
          onCategoryChange={setActiveCategory}
          onSelectProject={setSelectedProject}
        />

        <WaveDivider
          topColor="var(--vibe-bg-mid)"
          bottomColor="var(--vibe-bg-base)"
          accentColor="var(--vibe-wave-accent)"
          crestColor="var(--vibe-wave-crest)"
        />

        <SkillsSection themeSlug={themeSlug} />

        <WaveDivider
          topColor="var(--vibe-bg-base)"
          bottomColor="var(--vibe-bg-warm)"
          accentColor="var(--vibe-wave-accent)"
          crestColor="var(--vibe-wave-crest)"
          flip
        />

        <ContactSection
          profile={profile}
          receipts={receipts}
          themeSlug={themeSlug}
          trackId={activeTrack.id}
          onSubmitReceipt={handleAddReceipt}
        />
      </main>

      <Footer profile={profile} activeTrack={activeTrack} resolvedVibe={resolvedVibe} />

      <AudioPlayer
        activeTrack={activeTrack}
        vibeMode={vibeMode}
        resolvedVibe={resolvedVibe}
        sundownPhase={sundownPhase}
        isPlaying={isPlaying}
        isMuted={isMuted}
        volume={volume}
        currentTime={currentTime}
        duration={duration}
        playbackRate={playbackRate}
        liked={liked}
        audioReady={audioReady}
        audioError={audioError}
        onTogglePlay={handleTogglePlay}
        onNextTrack={handleNextTrack}
        onPrevTrack={handlePrevTrack}
        onCycleVibe={handleCycleAtmosphere}
        onToggleMute={handleToggleMute}
        onVolumeChange={handleVolumeChange}
        onSeek={handleSeek}
        onSetPlaybackRate={handleSetPlaybackRate}
        onToggleLike={handleToggleLike}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <Analytics />
    </div>
  );
}
