export type CodeTokenKind =
  | 'plain'
  | 'keyword'
  | 'string'
  | 'key'
  | 'type'
  | 'number'
  | 'comment'
  | 'punct';

export interface CodeToken {
  text: string;
  kind: CodeTokenKind;
}

export interface CodeTab {
  id: string;
  filename: string;
  lang: string;
  lines: CodeToken[][];
}

export const CODE_TABS: CodeTab[] = [
  {
    id: 'profile',
    filename: 'profile.ts',
    lang: 'TypeScript',
    lines: [
      [
        { text: 'export const ', kind: 'keyword' },
        { text: 'developer', kind: 'key' },
        { text: ' = {', kind: 'punct' },
      ],
      [
        { text: '  handle: ', kind: 'key' },
        { text: "'akale7777'", kind: 'string' },
        { text: ',', kind: 'punct' },
      ],
      [
        { text: '  status: ', kind: 'key' },
        { text: "'Middle Schooler'", kind: 'string' },
        { text: ',', kind: 'punct' },
      ],
      [
        { text: '  studio: ', kind: 'key' },
        { text: "'Echo Studios'", kind: 'string' },
        { text: ', ', kind: 'punct' },
        { text: '// group of businesses', kind: 'comment' },
      ],
      [
        { text: '  soundtrack: ', kind: 'key' },
        { text: "'Starboy — The Weeknd & Daft Punk'", kind: 'string' },
        { text: ',', kind: 'punct' },
      ],
      [
        { text: '  socials: {', kind: 'key' },
      ],
      [
        { text: "    ig: ", kind: 'key' },
        { text: "'@akale7777'", kind: 'string' },
        { text: ',', kind: 'punct' },
      ],
      [
        { text: "    snap: ", kind: 'key' },
        { text: "'mg_akale777'", kind: 'string' },
        { text: ',', kind: 'punct' },
      ],
      [
        { text: "    spotify: ", kind: 'key' },
        { text: "'ak777'", kind: 'string' },
      ],
      [
        { text: '  },', kind: 'punct' },
      ],
      [
        { text: '  pmunRank: ', kind: 'key' },
        { text: '4', kind: 'number' },
        { text: ', ', kind: 'punct' },
        { text: '// Yemen · FAO', kind: 'comment' },
      ],
      [{ text: '} as const;', kind: 'punct' }],
    ],
  },
  {
    id: 'stack',
    filename: 'stack.config.ts',
    lang: 'TypeScript',
    lines: [
      [
        { text: 'export const ', kind: 'keyword' },
        { text: 'buildStack', kind: 'key' },
        { text: ': ', kind: 'punct' },
        { text: 'StackLayer[]', kind: 'type' },
        { text: ' = [', kind: 'punct' },
      ],
      [
        { text: '  { stage: ', kind: 'punct' },
        { text: "'blueprint'", kind: 'string' },
        { text: ', tool: ', kind: 'punct' },
        { text: "'Figma'", kind: 'string' },
        { text: ' },', kind: 'punct' },
      ],
      [
        { text: '  { stage: ', kind: 'punct' },
        { text: "'ai_proto'", kind: 'string' },
        { text: ',  tool: ', kind: 'punct' },
        { text: "'Google Gemini Studio'", kind: 'string' },
        { text: ' },', kind: 'punct' },
      ],
      [
        { text: '  { stage: ', kind: 'punct' },
        { text: "'build'", kind: 'string' },
        { text: ',     tool: ', kind: 'punct' },
        { text: "'Cursor & Claude Code'", kind: 'string' },
        { text: ' },', kind: 'punct' },
      ],
      [
        { text: '  { stage: ', kind: 'punct' },
        { text: "'version'", kind: 'string' },
        { text: ',   tool: ', kind: 'punct' },
        { text: "'GitHub'", kind: 'string' },
        { text: ' },', kind: 'punct' },
      ],
      [
        { text: '  { stage: ', kind: 'punct' },
        { text: "'deploy'", kind: 'string' },
        { text: ',    tool: ', kind: 'punct' },
        { text: "'Vercel'", kind: 'string' },
        { text: ' },', kind: 'punct' },
      ],
      [
        { text: '  { stage: ', kind: 'punct' },
        { text: "'database'", kind: 'string' },
        { text: ',  tool: ', kind: 'punct' },
        { text: "'Supabase'", kind: 'string' },
        { text: ' },', kind: 'punct' },
      ],
      [{ text: '];', kind: 'punct' }],
    ],
  },
  {
    id: 'makex',
    filename: 'lunarx.py',
    lang: 'Python',
    lines: [
      [
        { text: '# MakeX World Championship — LunarX', kind: 'comment' },
      ],
      [
        { text: 'def ', kind: 'keyword' },
        { text: 'run_autonomous', kind: 'type' },
        { text: '(bot, notebook):', kind: 'punct' },
      ],
      [
        { text: '    platforms = [', kind: 'plain' },
        { text: "'Arduino Uno'", kind: 'string' },
        { text: ', ', kind: 'punct' },
        { text: "'Pi 5'", kind: 'string' },
        { text: ', ', kind: 'punct' },
        { text: "'mBot2'", kind: 'string' },
        { text: ']', kind: 'punct' },
      ],
      [
        { text: '    ', kind: 'plain' },
        { text: 'if ', kind: 'keyword' },
        { text: 'not bot.wires_secured():', kind: 'plain' },
      ],
      [
        { text: '        ', kind: 'plain' },
        { text: 'return ', kind: 'keyword' },
        { text: "notebook.log('recheck routing')", kind: 'string' },
      ],
      [
        { text: '    bot.calibrate(sensors=', kind: 'plain' },
        { text: "['ultrasonic', 'rfid']", kind: 'string' },
        { text: ')', kind: 'punct' },
      ],
      [
        { text: '    ', kind: 'plain' },
        { text: 'return ', kind: 'keyword' },
        { text: "'repeatable_run'", kind: 'string' },
      ],
      [
        { text: '    # Flashiness loses to repeatability', kind: 'comment' },
      ],
    ],
  },
];

export interface ChapterTrack {
  index: string;
  title: string;
  subtitle: string;
  filePath: string;
  href: string;
  accent: 'starboy' | 'spotify';
  tag: string;
}

export const CHAPTER_TRACKS: ChapterTrack[] = [
  {
    index: '01',
    title: 'AI App & Web Systems',
    subtitle: 'Gemini Studio · Claude Code · Cursor · Supabase',
    filePath: 'chapters/web_systems.ts',
    href: '#web-systems',
    accent: 'spotify',
    tag: '2026',
  },
  {
    index: '02',
    title: 'Echo Studios',
    subtitle: 'Multiple startups · Web · Apps · AI automations',
    filePath: 'ventures/echo_studios.json',
    href: '#maker',
    accent: 'starboy',
    tag: 'Group',
  },
  {
    index: '03',
    title: 'Robotics & MakeX LunarX',
    subtitle: 'Arduino Uno · Raspberry Pi 5 · mBot2 (CyberPi)',
    filePath: 'hardware/lunarx.py',
    href: '#robotics',
    accent: 'spotify',
    tag: 'Arena',
  },
  {
    index: '04',
    title: 'Diplomacy, Research & Study',
    subtitle: 'PMUN 4th · Yemen (FAO) · Bhopal brief · 6 subjects',
    filePath: 'notes/diplomacy.md',
    href: '#diplomacy',
    accent: 'starboy',
    tag: '4th',
  },
];

export function codeTabToPlainText(tab: CodeTab): string {
  return tab.lines
    .map((line) => line.map((token) => token.text).join(''))
    .join('\n');
}
