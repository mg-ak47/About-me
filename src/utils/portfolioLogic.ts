import type {
  ContactFormValues,
  ContactReceipt,
  ContactValidationErrors,
  ProfileSettings,
  ProfileValidationErrors,
  ProjectCategory,
  ProjectItem,
} from '../types/portfolio';

export function isSafeUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function cleanSocialHandle(raw: string): string {
  return raw.trim().replace(/^@+/, '');
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((item) => item.category === category);
}

export function getCategoryCounts(
  projects: ProjectItem[]
): Record<ProjectCategory, number> {
  const counts: Record<ProjectCategory, number> = {
    all: projects.length,
    web: 0,
    maker: 0,
    robotics: 0,
    diplomacy: 0,
  };
  for (const project of projects) {
    counts[project.category] += 1;
  }
  return counts;
}

export function validateContactForm(
  values: ContactFormValues
): ContactValidationErrors {
  const errors: ContactValidationErrors = {};
  const name = values.name.trim();
  const handle = values.handle.trim();
  const topic = values.topic.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = 'Please share your name (at least 2 characters).';
  }
  if (handle.length < 2) {
    errors.handle = 'Drop your Instagram, Snapchat, or contact handle so I can reply.';
  }
  if (!topic) {
    errors.topic = 'Please pick what you would like to chat about.';
  }
  if (message.length < 12) {
    errors.message = 'Add a quick note (at least 12 characters) so I have context.';
  }
  return errors;
}

export function createContactReceipt(
  values: ContactFormValues,
  now: Date = new Date()
): ContactReceipt {
  return {
    id: `msg-${now.getTime()}`,
    name: values.name.trim(),
    handle: values.handle.trim(),
    topic: values.topic.trim(),
    message: values.message.trim(),
    submittedAt: now.toLocaleString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  };
}

export function validateProfileSettings(
  settings: ProfileSettings
): ProfileValidationErrors {
  const errors: ProfileValidationErrors = {};
  if (!settings.displayName.trim()) {
    errors.displayName = 'Display name cannot be empty.';
  }
  if (settings.tagline.trim().length < 10) {
    errors.tagline = 'Keep your tagline at least 10 characters long.';
  }
  if (!cleanSocialHandle(settings.instagramHandle)) {
    errors.instagramHandle = 'Enter an Instagram handle.';
  }
  if (!cleanSocialHandle(settings.snapchatHandle)) {
    errors.snapchatHandle = 'Enter a Snapchat handle.';
  }
  if (!cleanSocialHandle(settings.spotifyHandle)) {
    errors.spotifyHandle = 'Enter a Spotify handle.';
  }
  if (!isSafeUrl(settings.githubUrl)) {
    errors.githubUrl = 'Use a valid https:// or http:// URL (or leave blank).';
  }
  return errors;
}

export function mergeProfileSettings(
  defaults: ProfileSettings,
  stored: unknown
): ProfileSettings {
  if (!stored || typeof stored !== 'object') {
    return { ...defaults };
  }
  const candidate = stored as Partial<Record<keyof ProfileSettings, unknown>>;
  const pickString = (key: keyof ProfileSettings): string => {
    const val = candidate[key];
    return typeof val === 'string' ? val : defaults[key];
  };
  return {
    displayName: pickString('displayName').trim() || defaults.displayName,
    tagline: pickString('tagline').trim() || defaults.tagline,
    instagramHandle: cleanSocialHandle(pickString('instagramHandle')) || defaults.instagramHandle,
    snapchatHandle: cleanSocialHandle(pickString('snapchatHandle')) || defaults.snapchatHandle,
    spotifyHandle: cleanSocialHandle(pickString('spotifyHandle')) || defaults.spotifyHandle,
    githubUrl: isSafeUrl(pickString('githubUrl')) ? pickString('githubUrl').trim() : defaults.githubUrl,
  };
}
