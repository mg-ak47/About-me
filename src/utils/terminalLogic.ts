import type { ProfileSettings } from '../types/portfolio';
import { cleanSocialHandle } from './portfolioLogic';
import {
  type SundownPhase,
  type VibeMode,
  type VibeTheme,
  formatAudioTime,
  getSwatchesForVibe,
  getThemeLabel,
  parseTimestampSeconds,
} from './audioLogic';

export type TerminalLineTone = 'default' | 'gold' | 'blue' | 'red' | 'muted';

export interface TerminalLine {
  id: string;
  text: string;
  tone: TerminalLineTone;
}

export interface TerminalAudioContext {
  trackTitle: string;
  trackArtist: string;
  trackIndex: number;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  playbackRate: number;
  liked: boolean;
  vibeMode: VibeMode;
  resolvedVibe: VibeTheme;
  sundownPhase?: SundownPhase;
}

export type TerminalAction =
  | { type: 'clear' }
  | { type: 'play' }
  | { type: 'pause' }
  | { type: 'toggle_play' }
  | { type: 'next_track' }
  | { type: 'prev_track' }
  | { type: 'select_track'; index: number }
  | { type: 'set_vibe'; mode: VibeMode }
  | { type: 'set_sundown_phase'; phase: SundownPhase }
  | { type: 'mute' }
  | { type: 'unmute' }
  | { type: 'seek'; seconds: number }
  | { type: 'volume'; level: number }
  | { type: 'speed'; rate: number }
  | { type: 'like_toggle' }
  | { type: 'jump'; sectionId: string };

export interface TerminalCommandResult {
  lines: TerminalLine[];
  action?: TerminalAction;
}

let seqCounter = 0;
export function makeLine(text: string, tone: TerminalLineTone = 'default'): TerminalLine {
  seqCounter += 1;
  return { id: `tl-${seqCounter}-${text.slice(0, 6)}`, text, tone };
}

export const QUICK_COMMANDS = [
  'help',
  'whoami',
  'next',
  'vibe sundown',
  'vibe city',
  'vibe auto',
  'play',
  'palette',
] as const;

export function getInitialTerminalLines(): TerminalLine[] {
  return [
    makeLine('akale7777@studio ~ % boot --vibe synced-playlist', 'blue'),
    makeLine('✓ playlist loaded: 01 Starboy · 02 Notion · 03 Show Me Love', 'gold'),
    makeLine("type 'next', 'track 2', 'vibe sundown', 'vibe city', or 'help'.", 'muted'),
  ];
}

export function runTerminalCommand(
  rawInput: string,
  profile: ProfileSettings,
  audio: TerminalAudioContext
): TerminalCommandResult {
  const input = rawInput.trim();
  if (!input) {
    return { lines: [] };
  }

  const parts = input.split(/\s+/);
  const cmd = parts[0].toLowerCase();
  const arg = parts.slice(1).join(' ');

  const insta = cleanSocialHandle(profile.instagramHandle);
  const snap = cleanSocialHandle(profile.snapchatHandle);
  const spotify = cleanSocialHandle(profile.spotifyHandle);

  switch (cmd) {
    case 'help':
      return {
        lines: [
          makeLine('Available commands:', 'gold'),
          makeLine('  whoami           profile snapshot (handle, role, studio, track)', 'default'),
          makeLine('  socials          Instagram, Snapchat, Spotify & GitHub', 'default'),
          makeLine('  stack            AI & modern web stack layers', 'default'),
          makeLine('  next | prev      switch song & theme together simultaneously', 'blue'),
          makeLine('  track <1|2|3>    1 = Starboy · 2 = Notion · 3 = Show Me Love', 'blue'),
          makeLine('  vibe <mode>      auto | city | sundown | ember | coral | twilight', 'gold'),
          makeLine('  palette          show active Night City or Beach Sundown palette', 'default'),
          makeLine('  play | pause     control the live soundtrack', 'blue'),
          makeLine('  seek <mm:ss>     jump track (e.g. seek 1:08 or seek 46)', 'blue'),
          makeLine('  volume <0-100>   adjust player volume level', 'blue'),
          makeLine('  speed <0.75|1|1.25>  set playback tempo', 'blue'),
          makeLine('  like             toggle heart on current track', 'blue'),
          makeLine('  open <section>   jump to work | robotics | maker | contact', 'muted'),
          makeLine('  starboy          print cover-art ASCII emblem', 'red'),
          makeLine('  clear            clear terminal output', 'muted'),
        ],
      };

    case 'whoami':
    case 'neofetch':
      return {
        lines: [
          makeLine(`  ✦  ${profile.displayName}.ai`, 'gold'),
          makeLine('  ─────────────────────────────', 'muted'),
          makeLine('  role     : Middle Schooler · AI App Dev · Maker', 'default'),
          makeLine('  studio   : Echo Studios (group of businesses · web, apps & AI)', 'default'),
          makeLine('  hardware : Arduino Uno · Raspberry Pi 5 · mBot2 (CyberPi)', 'default'),
          makeLine('  pmun     : 4th Place · Yemen (FAO)', 'blue'),
          makeLine(
            `  vibe     : ${getThemeLabel(audio.resolvedVibe, audio.sundownPhase ?? 'golden')} (${audio.vibeMode})`,
            'gold'
          ),
          makeLine(
            `  track    : ${audio.trackTitle} (${audio.isPlaying ? 'playing' : 'paused'} · ${formatAudioTime(audio.currentTime)})`,
            'red'
          ),
        ],
      };

    case 'socials':
    case 'connect':
      return {
        lines: [
          makeLine(`  instagram : @${insta}`, 'red'),
          makeLine(`  snapchat  : ${snap}`, 'gold'),
          makeLine(`  spotify   : ${spotify}`, 'blue'),
          makeLine(`  github    : ${profile.githubUrl || 'github.com/akale7777'}`, 'default'),
        ],
      };

    case 'stack':
      return {
        lines: [
          makeLine('  [blueprint]  Figma', 'blue'),
          makeLine('  [ai_proto]   Google Gemini Studio', 'gold'),
          makeLine('  [build]      Cursor & Claude Code', 'red'),
          makeLine('  [version]    GitHub', 'default'),
          makeLine('  [deploy]     Vercel', 'blue'),
          makeLine('  [database]   Supabase', 'gold'),
        ],
      };

    case 'palette':
    case 'colors': {
      const phase = audio.sundownPhase ?? 'golden';
      const label = getThemeLabel(audio.resolvedVibe, phase);
      const swatches = getSwatchesForVibe(audio.resolvedVibe, phase);
      return {
        lines: [
          makeLine(`  ${label} Palette · ${audio.trackTitle}:`, 'gold'),
          makeLine(`  ${swatches[0].hex}  ${swatches[0].name.padEnd(16)} (${swatches[0].role})`, 'gold'),
          makeLine(`  ${swatches[1].hex}  ${swatches[1].name.padEnd(16)} (${swatches[1].role})`, 'red'),
          makeLine(`  ${swatches[2].hex}  ${swatches[2].name.padEnd(16)} (${swatches[2].role})`, 'blue'),
          makeLine(`  ${swatches[3].hex}  ${swatches[3].name.padEnd(16)} (${swatches[3].role})`, 'muted'),
        ],
      };
    }

    case 'starboy':
      return {
        lines: [
          makeLine('   ____ _____ _   ____  ____   _____   __', 'gold'),
          makeLine('  / ___|_   _/ \\ |  _ \\| __ ) / _ \\ \\ / /', 'gold'),
          makeLine('  \\___ \\ | |/ _ \\| |_) |  _ \\| | | \\ V / ', 'red'),
          makeLine('   ___) || / ___ \\  _ <| |_) | |_| || |  ', 'red'),
          makeLine('  |____/ |_/_/  \\_\\_| \\_\\____/ \\___/ |_|  ', 'blue'),
          makeLine(`  ♫ Starboy · Notion · Show Me Love (with Tyla) · Spotify: ${spotify}`, 'muted'),
        ],
      };

    case 'next':
      return {
        lines: [makeLine('⏭ switching to next track & synced theme...', 'gold')],
        action: { type: 'next_track' },
      };

    case 'prev':
    case 'back':
      return {
        lines: [makeLine('⏮ switching to previous track & synced theme...', 'gold')],
        action: { type: 'prev_track' },
      };

    case 'track': {
      const idx = Number(arg) - 1;
      if (idx !== 0 && idx !== 1 && idx !== 2) {
        return {
          lines: [
            makeLine(
              'usage: track <1|2|3>  (1 = Starboy, 2 = Notion, 3 = Show Me Love with Tyla)',
              'red'
            ),
          ],
        };
      }
      const trackLabels = [
        '♫ loaded 01 · Starboy — The Weeknd & Daft Punk [Night City]',
        '♫ loaded 02 · Notion — The Rare Occasions [Golden Ember]',
        '♫ loaded 03 · Show Me Love (with Tyla) — WizTheMc, bees & honey, Tyla [Coral Horizon]',
      ];
      return {
        lines: [makeLine(trackLabels[idx], 'gold')],
        action: { type: 'select_track', index: idx },
      };
    }

    case 'vibe': {
      const val = arg.toLowerCase();
      if (val === 'ember' || val === 'golden-ember' || val === 'terracotta' || val === 'golden' || val === 'gold') {
        return {
          lines: [makeLine('✦ Golden Ember + Notion synced simultaneously', 'gold')],
          action: { type: 'set_sundown_phase', phase: 'golden' },
        };
      }
      if (val === 'coral' || val === 'twilight') {
        return {
          lines: [
            makeLine(
              `✦ ${val === 'coral' ? 'Coral Horizon' : 'Ocean Twilight'} + Show Me Love synced simultaneously`,
              'gold'
            ),
          ],
          action: { type: 'set_sundown_phase', phase: val },
        };
      }
      if (val !== 'auto' && val !== 'sundown' && val !== 'city') {
        return {
          lines: [
            makeLine('usage: vibe <auto | city | sundown | ember | coral | twilight>', 'red'),
          ],
        };
      }
      const label =
        val === 'auto'
          ? 'Auto Shift (Beach Sundown ⇄ Night City)'
          : val === 'sundown'
            ? 'Golden Ember + Notion'
            : 'Night City + Starboy';
      return {
        lines: [makeLine(`✦ atmosphere & soundtrack switched → ${label}`, 'gold')],
        action: { type: 'set_vibe', mode: val },
      };
    }

    case 'play':
      return {
        lines: [makeLine(`▶ playing ${audio.trackTitle} — ${audio.trackArtist}`, 'gold')],
        action: { type: 'play' },
      };

    case 'pause':
      return {
        lines: [makeLine(`⏸ paused ${audio.trackTitle}`, 'muted')],
        action: { type: 'pause' },
      };

    case 'toggle':
      return {
        lines: [
          makeLine(
            audio.isPlaying ? `⏸ pausing ${audio.trackTitle}...` : `▶ resuming ${audio.trackTitle}...`,
            'gold'
          ),
        ],
        action: { type: 'toggle_play' },
      };

    case 'mute':
      return {
        lines: [makeLine('🔇 muted background audio', 'muted')],
        action: { type: 'mute' },
      };

    case 'unmute':
      return {
        lines: [makeLine('🔊 unmuted background audio', 'blue')],
        action: { type: 'unmute' },
      };

    case 'like':
    case 'heart':
      return {
        lines: [
          makeLine(
            audio.liked
              ? `♡ removed ${audio.trackTitle} from favorites`
              : `♥ saved ${audio.trackTitle} to favorites on this device`,
            'red'
          ),
        ],
        action: { type: 'like_toggle' },
      };

    case 'seek': {
      const secs = parseTimestampSeconds(arg);
      if (secs === null) {
        return {
          lines: [makeLine('usage: seek <mm:ss> or seek <seconds> (example: seek 1:08)', 'red')],
        };
      }
      const bounded = audio.duration > 0 ? Math.min(secs, Math.floor(audio.duration)) : secs;
      return {
        lines: [makeLine(`↳ jumped ${audio.trackTitle} to ${formatAudioTime(bounded)}`, 'blue')],
        action: { type: 'seek', seconds: bounded },
      };
    }

    case 'volume':
    case 'vol': {
      const num = Number(arg);
      if (!Number.isFinite(num) || num < 0 || num > 100) {
        return { lines: [makeLine('usage: volume <0-100> (example: volume 65)', 'red')] };
      }
      return {
        lines: [makeLine(`♪ volume set to ${Math.round(num)}%`, 'gold')],
        action: { type: 'volume', level: num / 100 },
      };
    }

    case 'speed': {
      const rate = Number(arg);
      const allowed = [0.75, 1, 1.25];
      if (!allowed.includes(rate)) {
        return { lines: [makeLine('usage: speed <0.75 | 1 | 1.25>', 'red')] };
      }
      return {
        lines: [makeLine(`⚡ playback speed set to ${rate}x`, 'gold')],
        action: { type: 'speed', rate },
      };
    }

    case 'open':
    case 'cd': {
      const map: Record<string, string> = {
        top: 'top',
        hero: 'top',
        studio: 'studio',
        web: 'web-systems',
        'web-systems': 'web-systems',
        maker: 'maker',
        echo: 'maker',
        robotics: 'robotics',
        diplomacy: 'diplomacy',
        work: 'work',
        projects: 'work',
        archive: 'work',
        skills: 'skills',
        contact: 'contact',
      };
      const target = map[arg.toLowerCase()];
      if (!target) {
        return { lines: [makeLine('sections: studio, web, maker, robotics, diplomacy, work, skills, contact', 'muted')] };
      }
      return {
        lines: [makeLine(`↗ scrolling to #${target}`, 'blue')],
        action: { type: 'jump', sectionId: target },
      };
    }

    case 'clear':
      return { lines: [], action: { type: 'clear' } };

    default:
      return {
        lines: [makeLine(`command not found: ${cmd}. try 'help'`, 'red')],
      };
  }
}
