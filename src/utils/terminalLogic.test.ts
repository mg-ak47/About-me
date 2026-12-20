import assert from 'node:assert/strict';
import test from 'node:test';
import { DEFAULT_PROFILE } from '../data/profile.ts';
import {
  NOTION_CHAPTERS,
  SHOW_ME_LOVE_CHAPTERS,
  generateWaveformBars,
  getActiveChapterIndex,
  parseTimestampSeconds,
} from './audioLogic.ts';
import { runTerminalCommand, type TerminalAudioContext } from './terminalLogic.ts';

const baseAudio: TerminalAudioContext = {
  trackTitle: 'Starboy',
  trackArtist: 'The Weeknd & Daft Punk',
  trackIndex: 0,
  isPlaying: false,
  isMuted: false,
  volume: 0.42,
  currentTime: 30,
  duration: 229,
  playbackRate: 1,
  liked: false,
  vibeMode: 'auto',
  resolvedVibe: 'city',
};

test('parseTimestampSeconds handles mm:ss and raw seconds safely', () => {
  assert.equal(parseTimestampSeconds('1:18'), 78);
  assert.equal(parseTimestampSeconds('0:05'), 5);
  assert.equal(parseTimestampSeconds('46'), 46);
  assert.equal(parseTimestampSeconds('bad'), null);
  assert.equal(parseTimestampSeconds('1:99'), null);
});

test('getActiveChapterIndex tracks current song position accurately for all 3 tracks', () => {
  assert.equal(getActiveChapterIndex(0), 0);
  assert.equal(getActiveChapterIndex(15), 1);
  assert.equal(getActiveChapterIndex(80), 3);
  assert.equal(getActiveChapterIndex(210), 6);
  assert.equal(getActiveChapterIndex(-5), 0);

  assert.equal(getActiveChapterIndex(0, NOTION_CHAPTERS), 0);
  assert.equal(getActiveChapterIndex(60, NOTION_CHAPTERS), 2);
  assert.equal(getActiveChapterIndex(165, NOTION_CHAPTERS), 5);

  assert.equal(getActiveChapterIndex(0, SHOW_ME_LOVE_CHAPTERS), 0);
  assert.equal(getActiveChapterIndex(45, SHOW_ME_LOVE_CHAPTERS), 2);
  assert.equal(getActiveChapterIndex(150, SHOW_ME_LOVE_CHAPTERS), 5);
});

test('generateWaveformBars produces bounded normalized bars', () => {
  const bars = generateWaveformBars(40);
  assert.equal(bars.length, 40);
  for (const bar of bars) {
    assert.ok(bar >= 0.18 && bar <= 1);
  }
});

test('runTerminalCommand executes playlist, vibe, Spotify, and profile commands cleanly', () => {
  const play = runTerminalCommand('play', DEFAULT_PROFILE, baseAudio);
  assert.equal(play.action?.type, 'play');

  const next = runTerminalCommand('next', DEFAULT_PROFILE, baseAudio);
  assert.equal(next.action?.type, 'next_track');

  const track2 = runTerminalCommand('track 2', DEFAULT_PROFILE, baseAudio);
  assert.deepEqual(track2.action, { type: 'select_track', index: 1 });

  const track3 = runTerminalCommand('track 3', DEFAULT_PROFILE, baseAudio);
  assert.deepEqual(track3.action, { type: 'select_track', index: 2 });

  const vibeSundown = runTerminalCommand('vibe sundown', DEFAULT_PROFILE, baseAudio);
  assert.deepEqual(vibeSundown.action, { type: 'set_vibe', mode: 'sundown' });

  const vibeEmber = runTerminalCommand('vibe ember', DEFAULT_PROFILE, baseAudio);
  assert.deepEqual(vibeEmber.action, { type: 'set_sundown_phase', phase: 'golden' });

  const vibeTerracotta = runTerminalCommand('vibe terracotta', DEFAULT_PROFILE, baseAudio);
  assert.deepEqual(vibeTerracotta.action, { type: 'set_sundown_phase', phase: 'golden' });

  const vibeCoral = runTerminalCommand('vibe coral', DEFAULT_PROFILE, baseAudio);
  assert.deepEqual(vibeCoral.action, { type: 'set_sundown_phase', phase: 'coral' });

  const vibeCity = runTerminalCommand('vibe city', DEFAULT_PROFILE, baseAudio);
  assert.deepEqual(vibeCity.action, { type: 'set_vibe', mode: 'city' });

  const seek = runTerminalCommand('seek 1:18', DEFAULT_PROFILE, baseAudio);
  assert.deepEqual(seek.action, { type: 'seek', seconds: 78 });

  const vol = runTerminalCommand('volume 80', DEFAULT_PROFILE, baseAudio);
  assert.deepEqual(vol.action, { type: 'volume', level: 0.8 });

  const speed = runTerminalCommand('speed 1.25', DEFAULT_PROFILE, baseAudio);
  assert.deepEqual(speed.action, { type: 'speed', rate: 1.25 });

  const clear = runTerminalCommand('clear', DEFAULT_PROFILE, baseAudio);
  assert.equal(clear.action?.type, 'clear');

  const badSeek = runTerminalCommand('seek nope', DEFAULT_PROFILE, baseAudio);
  assert.equal(badSeek.action, undefined);

  const socials = runTerminalCommand('socials', DEFAULT_PROFILE, baseAudio);
  const text = socials.lines.map((l) => l.text).join('\n');
  assert.match(text, /akale7777/);
  assert.match(text, /mg_akale777/);
  assert.match(text, /ak777/);
});
