import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BGM_TRACK,
  PLAYLIST_TRACKS,
  calculateProgressPercent,
  clampUnit,
  formatAudioTime,
  getSwatchesForVibe,
  getThemeLabel,
  getThemeSlug,
  getTrackIndexForTheme,
} from './audioLogic.ts';

test('formatAudioTime renders mm:ss cleanly and guards invalid inputs', () => {
  assert.equal(formatAudioTime(0), '0:00');
  assert.equal(formatAudioTime(9.8), '0:09');
  assert.equal(formatAudioTime(230.4), '3:50');
  assert.equal(formatAudioTime(-5), '0:00');
  assert.equal(formatAudioTime(Number.NaN), '0:00');
  assert.equal(formatAudioTime(Number.POSITIVE_INFINITY), '0:00');
});

test('clampUnit bounds values strictly between 0 and 1', () => {
  assert.equal(clampUnit(-0.4), 0);
  assert.equal(clampUnit(0), 0);
  assert.equal(clampUnit(0.42), 0.42);
  assert.equal(clampUnit(1.9), 1);
  assert.equal(clampUnit(Number.NaN), 0);
});

test('calculateProgressPercent computes bounded percentages safely', () => {
  assert.equal(calculateProgressPercent(0, 0), 0);
  assert.equal(calculateProgressPercent(115, 230), 50);
  assert.equal(calculateProgressPercent(400, 230), 100);
  assert.equal(calculateProgressPercent(-10, 230), 0);
});

test('PLAYLIST_TRACKS contains Starboy, Notion (Golden Ember), and Show Me Love (with Tyla)', () => {
  assert.equal(PLAYLIST_TRACKS.length, 3);
  assert.equal(BGM_TRACK.title, 'Starboy');
  assert.equal(
    BGM_TRACK.src,
    '/assets/aistudio/341.The_Weeknd_Daft_Punk_-_Starboy_6dd4269f.mp3'
  );

  assert.equal(PLAYLIST_TRACKS[1].title, 'Notion');
  assert.equal(PLAYLIST_TRACKS[1].artist, 'The Rare Occasions');
  assert.equal(
    PLAYLIST_TRACKS[1].src,
    '/assets/aistudio/The_Rare_Occasions_-_Notion_69609aac.mp3'
  );
  assert.equal(PLAYLIST_TRACKS[1].coverArt, '/assets/aistudio/image_609b3b4a.png');
  assert.equal(PLAYLIST_TRACKS[1].vibe, 'sundown');
  assert.equal(PLAYLIST_TRACKS[1].sundownPhase, 'golden');

  assert.equal(PLAYLIST_TRACKS[2].title, 'Show Me Love (with Tyla)');
  assert.equal(
    PLAYLIST_TRACKS[2].src,
    '/assets/aistudio/Show_Me_Love__with_Tyla__e9ad1a47.mp3'
  );
  assert.equal(PLAYLIST_TRACKS[2].coverArt, '/assets/aistudio/image_653b6d7a.png');
  assert.equal(PLAYLIST_TRACKS[2].vibe, 'sundown');
  assert.equal(PLAYLIST_TRACKS[2].sundownPhase, 'coral');
  assert.ok(BGM_TRACK.defaultVolume > 0 && BGM_TRACK.defaultVolume <= 1);
});

test('getTrackIndexForTheme, getThemeLabel, and getThemeSlug stay synced', () => {
  assert.equal(getTrackIndexForTheme('city'), 0);
  assert.equal(getTrackIndexForTheme('sundown', 'golden'), 1);
  assert.equal(getTrackIndexForTheme('sundown', 'coral'), 2);
  assert.equal(getTrackIndexForTheme('sundown', 'twilight'), 2);

  assert.equal(getThemeLabel('city'), 'Night City');
  assert.equal(getThemeLabel('sundown', 'golden'), 'Golden Ember');
  assert.equal(getThemeSlug('sundown', 'golden'), 'golden-ember');
  assert.equal(getThemeSlug('sundown', 'coral'), 'coral-horizon');
});

test('getSwatchesForVibe returns distinct Night City and Golden Ember palettes', () => {
  const city = getSwatchesForVibe('city');
  const golden = getSwatchesForVibe('sundown', 'golden');
  const coral = getSwatchesForVibe('sundown', 'coral');
  const twilight = getSwatchesForVibe('sundown', 'twilight');
  assert.equal(city[0].hex, '#E50938');
  assert.equal(golden[0].hex, '#FFD875');
  assert.equal(golden[1].hex, '#DF553A');
  assert.notEqual(city[1].hex, golden[0].hex);
  assert.equal(coral[1].hex, '#FF5E7E');
  assert.equal(twilight[2].hex, '#2DD4BF');
});
