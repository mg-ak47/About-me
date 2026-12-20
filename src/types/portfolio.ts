export type ProjectCategory = 'all' | 'web' | 'maker' | 'robotics' | 'diplomacy';

export interface ProfileSettings {
  displayName: string;
  tagline: string;
  instagramHandle: string;
  snapchatHandle: string;
  spotifyHandle: string;
  githubUrl: string;
}

export interface BuildLayer {
  index: string;
  title: string;
  question: string;
  description: string;
}

export interface TimelineItem {
  period: string;
  lane: string;
  title: string;
  detail: string;
}

export type ProjectVisualVariant =
  | 'workflow'
  | 'clinic'
  | 'ca-portal'
  | 'tictactoe'
  | 'pmun'
  | 'bhopal';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  summary: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  visualVariant?: ProjectVisualVariant;
  challenge: string;
  approach: string;
  highlights: string[];
  outcome: string;
  tools: string[];
}

export interface SkillEntry {
  name: string;
  role: string;
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  skills: SkillEntry[];
}

export interface ThreadPrinciple {
  index: string;
  title: string;
  body: string;
}

export interface ContactReceipt {
  id: string;
  name: string;
  handle: string;
  topic: string;
  message: string;
  submittedAt: string;
}

export interface ContactFormValues {
  name: string;
  handle: string;
  topic: string;
  message: string;
}

export interface ContactValidationErrors {
  name?: string;
  handle?: string;
  topic?: string;
  message?: string;
}

export interface ProfileValidationErrors {
  displayName?: string;
  tagline?: string;
  instagramHandle?: string;
  snapchatHandle?: string;
  spotifyHandle?: string;
  githubUrl?: string;
}
