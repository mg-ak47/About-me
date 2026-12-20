import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_PROFILE, PROJECTS } from '../data/profile';
import {
  cleanSocialHandle,
  createContactReceipt,
  filterProjects,
  getCategoryCounts,
  isSafeUrl,
  mergeProfileSettings,
  validateContactForm,
  validateProfileSettings,
} from './portfolioLogic';

test('filterProjects returns all items for "all" and narrows per category', () => {
  const all = filterProjects(PROJECTS, 'all');
  assert.equal(all.length, PROJECTS.length);

  const robotics = filterProjects(PROJECTS, 'robotics');
  assert.ok(robotics.length > 0);
  assert.ok(robotics.every((item) => item.category === 'robotics'));

  const maker = filterProjects(PROJECTS, 'maker');
  assert.equal(maker.length, 1);
  assert.equal(maker[0].id, '3d-echo-studios');
});

test('getCategoryCounts adds up cleanly to total projects', () => {
  const counts = getCategoryCounts(PROJECTS);
  assert.equal(counts.all, PROJECTS.length);
  assert.equal(
    counts.web + counts.maker + counts.robotics + counts.diplomacy,
    PROJECTS.length
  );
});

test('cleanSocialHandle strips leading @ and whitespace', () => {
  assert.equal(cleanSocialHandle('  @@akale7777  '), 'akale7777');
  assert.equal(cleanSocialHandle('mg_akale777'), 'mg_akale777');
});

test('validateContactForm rejects empty/invalid input and accepts valid social handle message', () => {
  const emptyErrors = validateContactForm({
    name: '',
    handle: '',
    topic: '',
    message: 'hi',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.handle);
  assert.ok(emptyErrors.topic);
  assert.ok(emptyErrors.message);

  const cleanErrors = validateContactForm({
    name: 'Riya',
    handle: '@riya.studio',
    topic: 'Orthopedic Clinic / Healthcare Site',
    message: 'Looking to redesign our clinic website with calm mobile booking.',
  });
  assert.deepEqual(cleanErrors, {});
});

test('createContactReceipt trims fields and assigns timestamped id', () => {
  const fixedDate = new Date('2026-12-19T10:30:00Z');
  const receipt = createContactReceipt(
    {
      name: '  Kabir  ',
      handle: '  @kabir_builds  ',
      topic: 'Just Saying Hello',
      message: '  Really liked your MakeX LunarX build notes!  ',
    },
    fixedDate
  );
  assert.equal(receipt.name, 'Kabir');
  assert.equal(receipt.handle, '@kabir_builds');
  assert.equal(receipt.message, 'Really liked your MakeX LunarX build notes!');
  assert.equal(receipt.id, `msg-${fixedDate.getTime()}`);
  assert.ok(receipt.submittedAt.length > 0);
});

test('isSafeUrl blocks javascript: URIs and allows https/http/empty', () => {
  assert.equal(isSafeUrl(''), true);
  assert.equal(isSafeUrl('https://github.com/akale7777'), true);
  assert.equal(isSafeUrl('http://example.com'), true);
  assert.equal(isSafeUrl('javascript:alert(1)'), false);
  assert.equal(isSafeUrl('data:text/html,hi'), false);
});

test('validateProfileSettings checks social handles and flags unsafe URLs', () => {
  const errors = validateProfileSettings({
    ...DEFAULT_PROFILE,
    instagramHandle: '  ',
    githubUrl: 'javascript:void(0)',
  });
  assert.ok(errors.instagramHandle);
  assert.ok(errors.githubUrl);
  assert.deepEqual(validateProfileSettings(DEFAULT_PROFILE), {});
});

test('mergeProfileSettings safely falls back on malformed or unsafe stored objects', () => {
  assert.deepEqual(mergeProfileSettings(DEFAULT_PROFILE, null), DEFAULT_PROFILE);
  const merged = mergeProfileSettings(DEFAULT_PROFILE, {
    displayName: '  akale7777  ',
    instagramHandle: '@akale7777',
    snapchatHandle: 'mg_akale777',
    spotifyHandle: 'ak777',
    githubUrl: 'javascript:alert(1)',
  });
  assert.equal(merged.displayName, 'akale7777');
  assert.equal(merged.instagramHandle, 'akale7777');
  assert.equal(merged.githubUrl, DEFAULT_PROFILE.githubUrl);
});
