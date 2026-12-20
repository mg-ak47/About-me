import type {
  BuildLayer,
  ProfileSettings,
  ProjectCategory,
  ProjectItem,
  SkillGroup,
  ThreadPrinciple,
  TimelineItem,
} from '../types/portfolio';

export const HERO_IMAGE = '/src/assets/images/project_web_systems_1797736746977.jpg';
export const PROFILE_AVATAR = '/assets/aistudio/image_86996591.png';

export const DEFAULT_PROFILE: ProfileSettings = {
  displayName: 'akale7777',
  tagline: 'Building AI workflows, clean web systems, 3D creations, and robots.',
  instagramHandle: 'akale7777',
  snapchatHandle: 'mg_akale777',
  spotifyHandle: 'ak777',
  githubUrl: '',
};

export const HERO_HIGHLIGHTS = [
  { label: 'Currently', value: 'Middle Schooler' },
  { label: 'Business Group', value: 'Echo Studios' },
  { label: 'PMUN Result', value: '4th · Yemen (FAO)' },
  { label: 'Arena Track', value: 'MakeX · LunarX Challenge' },
];

export const CATEGORY_OPTIONS: Array<{ id: ProjectCategory; label: string }> = [
  { id: 'all', label: 'All Work' },
  { id: 'web', label: 'AI & Web' },
  { id: 'maker', label: '3D & Maker' },
  { id: 'robotics', label: 'Robotics' },
  { id: 'diplomacy', label: 'Research & MUN' },
];

export const BUILD_LAYERS: BuildLayer[] = [
  {
    index: '01',
    title: 'The Problem Layer',
    question: 'What friction actually exists?',
    description:
      'If a clinic, firm, or user is losing time to manual scheduling, scattered spreadsheets, slow pages, or confusing navigation, software has to remove that exact bottleneck—not just look impressive in a screenshot.',
  },
  {
    index: '02',
    title: 'The System Layer',
    question: 'How should data move and stay safe?',
    description:
      'I map out tables, user flows, edge cases, and failure states early—keeping schemas clean, access rules proper, and test environments separated from live deployments so logic never feels patched together.',
  },
  {
    index: '03',
    title: 'The Interface Layer',
    question: 'How effortlessly does it feel in use?',
    description:
      'Once structure holds up, the interface needs to disappear into calm spacing, fast load times, clear hierarchy, and predictable interactions that make complex tools feel simple.',
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    period: 'Web & AI',
    lane: 'Systems Engineering',
    title: 'AI Apps, Automated Workflows & Client Verticals',
    detail:
      'Shipping full-stack apps and lightweight ERP tools with Google Gemini Studio, Claude Code, Cursor, Figma, GitHub, Vercel, and Supabase—shaped around orthopedic clinics and chartered accountant firms.',
  },
  {
    period: 'Group',
    lane: 'Multiple Startups',
    title: 'Echo Studios',
    detail:
      'A group of businesses where I own multiple startups—centered on launching and creating business websites, apps, and AI automations, alongside 3D-printed creations and storefronts.',
  },
  {
    period: 'Arena',
    lane: 'MakeX World Championship',
    title: 'LunarX Challenge Engineering Cycle',
    detail:
      'Engineered repeatable autonomous mBot2 (CyberPi) runs backed by wiring discipline, voltage-aware tuning, calm pit-lane debugging, and structured engineering notebooks.',
  },
  {
    period: 'Bench',
    lane: 'Circuits & Embedded',
    title: 'Arduino Uno, Raspberry Pi 5 & Sensor Builds',
    detail:
      'Integrated ultrasonic dual-servo gates, RFID access logic, 8×8 MAX7219 LED matrices, and a TFT touchscreen Tic-Tac-Toe game with an external matrix scoreboard.',
  },
  {
    period: 'Floor',
    lane: 'Podar MUN',
    title: 'Representing Yemen in the FAO Committee — Ranked 4th',
    detail:
      'Researched food insecurity, agricultural recovery, and early-warning policy to draft actionable resolution clauses and stay composed under live pushback.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ai-erp-workflows',
    title: 'Automated AI Workflows & Custom ERP Tools',
    category: 'web',
    categoryLabel: 'AI & Web',
    year: '2026',
    featured: true,
    visualVariant: 'workflow',
    summary:
      'Lightweight operational hubs that replace disconnected apps and copy-paste routines with intake forms, structured Supabase tables, automated summaries, and calm dashboards.',
    challenge:
      'Small teams routinely juggle five disconnected tools, losing details across spreadsheets, chats, and manual follow-ups without having an IT department to maintain complex enterprise software.',
    approach:
      'Mapped the Problem, System, and Interface layers first—prototyping structured prompts and workflows in Google Gemini Studio, refining logic quickly in Cursor and Claude Code, and backing everything with clean Supabase schemas and access rules.',
    highlights: [
      'Unified intake forms connected directly to validated relational tables',
      'AI-assisted structured summaries that cut down repetitive review time',
      'Separated test and live environments with role-aware access configurations',
    ],
    outcome:
      'Operational clarity: fewer missed details, faster turnaround times, and maintainable infrastructure a lean team can actually rely on every day.',
    tools: ['Google Gemini Studio', 'Claude Code', 'Cursor', 'Supabase', 'Vercel', 'GitHub'],
  },
  {
    id: '3d-echo-studios',
    title: 'Echo Studios',
    category: 'maker',
    categoryLabel: '3D & Maker',
    year: '2026',
    image: '/src/assets/images/project_3d_echo_1797736745592.jpg',
    imageAlt: 'Matte white and pale seafoam 3D-printed architectural objects resting on warm travertine stone beside minimalist packaging.',
    summary:
      'A group of businesses where I own multiple startups—with the main center focused on launching and creating business websites, apps, and AI automations, alongside creative product drops.',
    challenge:
      'Businesses need fast, dependable digital systems without stitching together disconnected agencies, while new startup ideas stall when web, app, automation, and product execution live in separate silos.',
    approach:
      'Built Echo Studios as an umbrella group uniting multiple startups around one core engine: designing and launching business websites, custom apps, and AI automations with Figma, Google Gemini Studio, Cursor, Claude Code, Vercel, and Supabase—paired with rapid physical prototyping for tangible ventures.',
    highlights: [
      'Umbrella group of businesses housing multiple startups under one roof',
      'Core focus on launching and creating business websites, apps, and AI automations',
      'Shared design, web, and 3D prototyping pipeline for digital and physical launches',
    ],
    outcome:
      'One cohesive startup ecosystem turning business problems and original ideas into launched websites, apps, automations, and real-world products.',
    tools: ['Business Websites', 'Apps', 'AI Automations', 'Google Gemini Studio', 'Supabase', '3D Prototyping'],
  },
  {
    id: 'makex-lunarx',
    title: 'MakeX World Championship — LunarX Challenge',
    category: 'robotics',
    categoryLabel: 'Robotics',
    year: '2025',
    image: '/src/assets/images/project_makex_lunarx_1797736748184.jpg',
    imageAlt: 'Compact modular competition robotics rover with brushed aluminum frame and neatly routed cables on a bright arena surface.',
    summary:
      'Competition-grade autonomous robotics engineering built for repeatable runs under shifting battery voltage, lighting, and starting alignment.',
    challenge:
      'On an arena floor, flashiness loses to consistency. Small mechanical shifts, loose wires, or untested assumptions turn into instant run failures under pressure.',
    approach:
      'Programmed mBot2 (CyberPi) fluidly across mBlock 5 for fast track debugging and Python for structured logic. Treated every practice session like an engineering cycle backed by detailed documentation.',
    highlights: [
      'Secured cable routing and rigid mounts built for fast pit-lane repairs',
      'Detailed engineering notebooks tracking wiring logic, iterations, and test logs',
      'Fault-isolation checklist separating hardware, sensor threshold, and timing bugs',
    ],
    outcome:
      'Shifted from building cool isolated prototypes to delivering calm, repeatable, mission-ready robotic systems under championship pressure.',
    tools: ['mBot2 (CyberPi)', 'mBlock 5', 'Python', 'Engineering Notebook', 'Sensor Calibration'],
  },
  {
    id: 'ultrasonic-servo-gate',
    title: 'Ultrasonic Dual-Servo Gate & RFID Access Logic',
    category: 'robotics',
    categoryLabel: 'Robotics',
    year: '2025',
    image: '/src/assets/images/project_robotics_bench_1797736747538.jpg',
    imageAlt: 'Tidy robotics bench displaying an Arduino Uno, routed teal and white jumper wires, ultrasonic sensor, micro servo gate, and LED dot matrix.',
    summary:
      'Deterministic Arduino Uno bench builds pairing debounced ultrasonic sensing, synchronized dual-servo actuation, buzzer alerts, and RFID state validation.',
    challenge:
      'Raw sensor pulses fluctuate, servos jitter when power dips, and single lucky runs hide unreliable ground connections.',
    approach:
      'Tested each module standalone before integration, labeled every signal line clearly, isolated power early, and added debouncing plus explicit trigger thresholds inside lean C++ sketches.',
    highlights: [
      'Noisy ultrasonic readings smoothed with clean trigger windows and debounce logic',
      'RFID unique-ID polling structured around predictable allow/deny state transitions',
      'Repeatable cycle testing instead of trusting a single lucky demonstration',
    ],
    outcome:
      'Reinforced state-awareness and lean execution habits that carry directly back into frontend loading, error, and success states.',
    tools: ['Arduino Uno', 'C++', 'Ultrasonic Sensors', 'Dual Servos', 'RFID Modules'],
  },
  {
    id: 'orthopedic-clinics',
    title: 'Orthopedic Surgeons & Private Clinic Sites',
    category: 'web',
    categoryLabel: 'AI & Web',
    year: '2026',
    visualVariant: 'clinic',
    summary:
      'Calm, mobile-first healthcare sites focused on clear specializations, consultation timings, directions, and effortless booking.',
    challenge:
      'Patients visiting a clinic website are often anxious or pressed for time; slow pages, flashy trends, and cluttered navigation create immediate frustration.',
    approach:
      'Stripped away agency fluff to spotlight trust and clarity: legible type hierarchy, instant access to specializations and hours, and streamlined mobile inquiry flows.',
    highlights: [
      'Zero-clutter information architecture built for quick phone scanning',
      'Clear consultation details, directions, and frictionless booking inquiries',
      'Fast deployment previews via Vercel for testing on real mobile screens',
    ],
    outcome:
      'A practical healthcare web blueprint built around trust, calm design, and measurable time saved for patients and front-desk staff.',
    tools: ['Figma', 'Cursor', 'Claude Code', 'Vercel', 'Supabase'],
  },
  {
    id: 'ca-portals',
    title: 'Chartered Accountants & Advisory Firm Portals',
    category: 'web',
    categoryLabel: 'AI & Web',
    year: '2026',
    visualVariant: 'ca-portal',
    summary:
      'Structured web presence and organized inquiry flows for financial and advisory practices where credibility and clean documentation come first.',
    challenge:
      'Outdated practice sites bury service lines, offer weak inquiry handling, and fail to communicate the rigor clients expect from financial advisors.',
    approach:
      'Structured services cleanly, paired composed typography with secure intake forms, and designed organized documentation handoffs grounded in clean data models.',
    highlights: [
      'Clear breakdown of tax, audit, and advisory services for rapid reading',
      'Secure inquiry validation and structured lead tracking via Supabase',
      'Version-controlled architecture on GitHub for safe ongoing updates',
    ],
    outcome:
      'Digital infrastructure that immediately separates a modern practice from cluttered legacy brochures.',
    tools: ['Figma', 'GitHub', 'Supabase', 'Vercel', 'Google Gemini Studio'],
  },
  {
    id: 'tft-tictactoe-matrix',
    title: 'TFT Touchscreen Tic-Tac-Toe & Matrix Scoreboard',
    category: 'robotics',
    categoryLabel: 'Robotics',
    year: '2025',
    visualVariant: 'tictactoe',
    summary:
      'Interactive multi-component hardware game combining a TFT touch interface on Arduino Uno with an external 8×8 MAX7219 LED matrix scoreboard.',
    challenge:
      'Simultaneously managing display coordinates, resistive touch debouncing, win/draw game logic, and crisp SPI matrix updates without flicker or wiring faults.',
    approach:
      'Mapped screen hitboxes carefully, decoupled board state transitions from rendering routines, and drove the 8×8 MAX7219 matrix with structured timing frames.',
    highlights: [
      'Touch-debounced coordinate mapping for reliable player input',
      'External 8×8 MAX7219 LED matrix giving instant score visibility at a glance',
      'Clean multi-component wiring disciplined enough for repeated demos',
    ],
    outcome:
      'A playable physical prototype proving clean state modeling works the exact same way on pins and pixels.',
    tools: ['Arduino Uno', 'TFT Touchscreen', '8×8 MAX7219', 'C++', 'State Logic'],
  },
  {
    id: 'pmun-yemen-fao',
    title: 'PMUN — Yemen in the FAO Committee',
    category: 'diplomacy',
    categoryLabel: 'Research & MUN',
    year: '2025',
    visualVariant: 'pmun',
    summary:
      'Represented Yemen inside the Food and Agriculture Organization committee at Podar Model United Nations, earning a 4th-place finish.',
    challenge:
      'Advocating credibly for a country facing complex post-conflict food insecurity leaves zero room for vague speeches or recycled talking points.',
    approach:
      'Researched agricultural recovery, supply-chain disruption, and early-warning systems to draft precise, actionable resolution clauses and respond calmly during live debate.',
    highlights: [
      'Finished ranked 4th in a competitive committee field',
      'Structured resolution drafting mirroring clean software specification rigor',
      'Composed, fact-first rebuttals under real-time floor pushback',
    ],
    outcome:
      'Sharpened how I communicate complex systems clearly in pitches, client conversations, and technical briefs.',
    tools: ['Policy Research', 'Resolution Drafting', 'Public Speaking', 'Structured Arguments'],
  },
  {
    id: 'bhopal-case-study',
    title: 'Bhopal Gas Tragedy — Root-Cause Case Study',
    category: 'diplomacy',
    categoryLabel: 'Research & MUN',
    year: '2025',
    visualVariant: 'bhopal',
    summary:
      'A structured disaster-management research brief tracing missing safeguards, root causes, quantified timelines, and long-term policy outcomes.',
    challenge:
      'Historical disasters are often summarized vaguely; turning dense facts into an honest, scannable analysis requires tracing systems failures rather than surface symptoms.',
    approach:
      'Applied the same engineering habit used in debugging: map the root cause first, quantify timelines and benchmarks, and format findings with crisp hierarchy for rapid reading.',
    highlights: [
      'Root-cause breakdown identifying specific missing safety layers',
      'Quantified timelines and verified milestones instead of vague opinions',
      'Clear section rhythm built for judges, teachers, and curious readers',
    ],
    outcome:
      'Demonstrated how structured analytical thinking translates seamlessly between historical research and technical systems design.',
    tools: ['Root-Cause Mapping', 'Quantitative Timelines', 'Technical Writing'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'web-ai',
    index: '01',
    title: 'AI & Modern Web Stack',
    subtitle: 'One cohesive stack where every tool earns its keep.',
    skills: [
      { name: 'Google Gemini Studio', role: 'Rapidly prototyping AI features, structured outputs & prompts' },
      { name: 'Cursor & Claude Code', role: 'High-speed full-stack building, refactoring & bug hunting' },
      { name: 'Figma', role: 'Page hierarchy, spacing & visual blueprints before coding' },
      { name: 'GitHub', role: 'Clean commits, branches & safe rollback across experiments' },
      { name: 'Vercel', role: 'Fast deployments & real-screen preview URLs in moments' },
      { name: 'Supabase', role: 'Relational databases, auth & clean access-rule security' },
    ],
  },
  {
    id: 'robotics',
    index: '02',
    title: 'Robotics & Hardware Bench',
    subtitle: 'Stress-testing logic directly against physics and timing.',
    skills: [
      { name: 'Arduino Uno', role: 'Deterministic real-time pin logic, C++ sketches & sensor polling' },
      { name: 'Raspberry Pi 5', role: 'Linux-level control, networking, logging & AI-hardware bridges' },
      { name: 'mBot & mBot2 (CyberPi)', role: 'Agile autonomous runs via mBlock 5 and Python' },
      { name: 'Sensors & Actuators', role: 'Ultrasonic pulses, dual servos, RFID & buzzer feedback' },
      { name: 'Displays & Output', role: '8×8 MAX7219 LED matrices & TFT touchscreen interfaces' },
    ],
  },
  {
    id: 'maker',
    index: '03',
    title: 'Maker & Creative Ventures',
    subtitle: 'Part of Echo Studios — owning multiple startups across websites, apps, AI automations & 3D drops.',
    skills: [
      { name: '3D Printing & Prototyping', role: 'Form factors, mounts, enclosures & custom desk accessories' },
      { name: 'Tolerance & Stress Review', role: 'Clearances, grip points, wall strength & print orientation' },
      { name: 'Repeatable Print Profiles', role: 'Predictable bed adhesion, infill & finish consistency' },
      { name: 'Editorial Presentation', role: 'Packaging, typography & storefronts that make launches cohesive' },
    ],
  },
  {
    id: 'execution',
    index: '04',
    title: 'Diplomacy, Research & Academics',
    subtitle: 'Structured thinking away from the code editor.',
    skills: [
      { name: 'Model UN & Policy Drafting', role: 'Actionable resolution clauses & calm debate composure (PMUN 4th)' },
      { name: 'Root-Cause Case Studies', role: 'Quantified timelines & failure-layer mapping for fast reading' },
      { name: 'Quantitative Study Rhythm', role: 'Day/evening page & question targets across 6 core subjects' },
      { name: 'Vertical Strategy', role: 'Clarity-first product thinking for clinics & CA firms' },
    ],
  },
];

export const PHYSICAL_MAKING_NOTES = [
  {
    title: 'Tolerances force honesty',
    body: 'If a clearance is off by a fraction of a millimeter, two parts will not seat cleanly—the same rigor behind clean database schemas, API contracts, and breakpoints.',
  },
  {
    title: 'Material constraints sharpen taste',
    body: 'You cannot hide weak fundamentals behind flashy transitions when someone is holding an object in their hand or opening physical packaging.',
  },
  {
    title: 'Story creates memory',
    body: 'Code solves mechanics, while typography, finish quality, and presentation decide whether people remember what you built five minutes later.',
  },
];

export const THREAD_PRINCIPLES: ThreadPrinciple[] = [
  {
    index: '01',
    title: 'Break big problems into verifiable units',
    body: 'Whether debugging a servo pulse, structuring a Supabase table, or planning an exam syllabus, isolate small pieces you can actually verify.',
  },
  {
    index: '02',
    title: 'Prepare deeply so pressure clarifies',
    body: 'On a competition floor, in a PMUN committee, or ahead of a client release, thorough prep turns high stakes into calm execution.',
  },
  {
    index: '03',
    title: 'Ship clear, honest work',
    body: 'A live web app, an engineering notebook, a drafted resolution, or a completed paper—every release should reflect real discipline.',
  },
];

export const SCHOOL_SUBJECTS = [
  'Mathematics',
  'Science',
  'Social Science',
  'English',
  'Hindi',
  'Marathi',
];

export const INQUIRY_TOPICS = [
  'Orthopedic Clinic / Healthcare Site',
  'CA / Professional Firm Portal',
  'Automated AI Workflow / Custom ERP',
  'Echo Studios Custom Piece',
  'Robotics / Competition Collaboration',
  'Just Saying Hello',
];

export const WEB_STACK_ITEMS = [
  {
    tool: 'Figma',
    stage: 'Blueprint',
    detail:
      'Laying out page structure, visual hierarchy, and component spacing before coding starts so implementation stays focused with fewer mid-build redesigns.',
  },
  {
    tool: 'Cursor & Claude Code',
    stage: 'Build & Refactor',
    detail:
      'Primary development workflow for shipping, editing, and debugging full-stack features quickly—testing multiple approaches while keeping full control over the codebase.',
  },
  {
    tool: 'Google Gemini Studio',
    stage: 'AI Prototyping',
    detail:
      'Core to prototyping AI-driven features, structured outputs, prompt workflows, and interactive ideas where static pages are no longer enough.',
  },
  {
    tool: 'GitHub',
    stage: 'Version Control',
    detail:
      'Every project lives under structured commits, branches, and traceable updates so bold experiments stay safe and easy to roll back.',
  },
  {
    tool: 'Vercel',
    stage: 'Deployment',
    detail:
      'Fast, modern deployments turning local edits into live preview URLs in seconds so builds can be tested on real phone and desktop screens.',
  },
  {
    tool: 'Supabase',
    stage: 'Data & Auth',
    detail:
      'Relational databases, authentication, and backend workflows with proper access rules and clean schemas—never shortcuts.',
  },
];

export const WORKFLOW_CAPABILITIES = [
  'Intake forms connected directly to structured Supabase tables',
  'Automated status tracking and clean review queues',
  'AI-assisted summaries that save hours of repetitive reading',
  'Calm, searchable internal dashboards built for lean teams',
  'Clean separation between testing setups and live environments',
];

export const CLIENT_VERTICALS = [
  {
    index: '01',
    title: 'Orthopedic Surgeons & Private Medical Clinics',
    tagline: 'Trust, legibility, and calm navigation come before flashy trends.',
    body:
      'Visitors landing on a clinic website are often anxious, rushed, or researching care for family. Clear specializations, consultation timings, directions, mobile-first reading, and effortless booking inquiries save real front-desk time.',
    deliverables: ['Mobile-First Architecture', 'Specialization & Timing Clarity', 'Frictionless Booking Flows'],
  },
  {
    index: '02',
    title: 'Chartered Accountants & Advisory Firms',
    tagline: 'Digital infrastructure matching real financial precision.',
    body:
      'When a firm handles audits, taxation, and long-term advisory, an outdated brochure site sends the wrong signal. Structured service lines, composed typography, and organized client documentation flows immediately build credibility.',
    deliverables: ['Structured Service Hierarchy', 'Validated Inquiry Handling', 'Organized Document Handoffs'],
  },
];

export const MAKER_PROTOTYPING_PILLARS = [
  {
    index: '01',
    title: 'Geometry & Stress Points',
    body: 'Evaluating where thin walls, load points, or grips need reinforcement—and where material can stay light without losing rigidity.',
  },
  {
    index: '02',
    title: 'Surface & Finish',
    body: 'Adjusting print orientation, tolerances, and layer flow so objects look intentional and clean right off the build plate.',
  },
  {
    index: '03',
    title: 'Repeatability',
    body: 'A one-off print is only a test. Tuning bed adhesion, infill, and dimensional accuracy turns a sketch into a dependable build profile.',
  },
];

export const ECHO_VENTURE_PILLARS = [
  {
    title: 'Core Center: Websites, Apps & AI Automations',
    body: 'The heart of Echo Studios is launching and building business websites, custom apps, and AI-powered automations that save teams time and drive real growth.',
  },
  {
    title: 'Multiple Startups Under One Group',
    body: 'Echo Studios operates as a group of businesses where I own and run multiple startups—sharing one lean design, engineering, and deployment stack across every venture.',
  },
  {
    title: '3D Drops & Physical Ventures',
    body: 'Beyond software, the group extends into small-batch 3D-printed creations, editorial packaging, and custom storefronts powered by the same launch pipeline.',
  },
];

export const HARDWARE_PLATFORMS = [
  {
    name: 'Arduino Uno',
    focus: 'Deterministic Timing & Sensors',
    body: 'Go-to board for real-time C++ pin control, servo pulses, ultrasonic distance polling, RFID reads, and crisp peripheral timing without OS overhead.',
  },
  {
    name: 'Raspberry Pi 5',
    focus: 'Higher-Level Compute & Bridges',
    body: 'When a project calls for networking, Linux workflows, data logging, or bridging physical hardware with AI-powered dashboards.',
  },
  {
    name: 'mBot & mBot2 (CyberPi)',
    focus: 'Arena Agility & Autonomous Runs',
    body: 'Agile competition platforms programmed fluidly across mBlock 5 for rapid track debugging and Python for clean structured logic.',
  },
];

export const BENCH_BUILDS = [
  {
    title: 'Ultrasonic Dual-Servo Gate',
    body: 'Smoothed noisy ultrasonic distance reads, synchronized dual servo arcs, and added debounce windows plus audible buzzer feedback.',
  },
  {
    title: 'RFID Access Logic',
    body: 'Polled unique tag identifiers against explicit allow/deny state tables to drive predictable gate and indicator responses.',
  },
  {
    title: '8×8 MAX7219 LED Matrices',
    body: 'Structured timing frames and crisp SPI control delivering animated icons, counters, and live numeric readouts at a glance.',
  },
  {
    title: 'TFT Touchscreen Tic-Tac-Toe',
    body: 'Paired a resistive touch screen with win/draw state logic and an external 8×8 matrix scoreboard—proving pins and pixels share the same clean design.',
  },
];

export const MAKEX_DISCIPLINES = [
  {
    index: '01',
    title: 'Mechanical & Wiring Discipline',
    body: 'Loose cables and flex points create unpredictable failures. Rigid mounts and clean wire routing cut troubleshooting time in half.',
  },
  {
    index: '02',
    title: 'Structured Engineering Documentation',
    body: 'Engineering notebooks tracking design iterations, wiring logic, calibration tables, and test outcomes make every run repeatable.',
  },
  {
    index: '03',
    title: 'Calm Under Pressure',
    body: 'Isolating hardware faults, sensor thresholds, and timing bugs systematically instead of guessing blindly when the clock is running.',
  },
];

export const CIRCUITS_TO_SOFTWARE = [
  {
    title: 'State Awareness',
    body: 'Every embedded system explicitly defines idle, triggered, error, and reset states—the exact mindset behind calm web UIs.',
  },
  {
    title: 'Minimal Overhead',
    body: 'Hardware leaves zero room for wasteful loops, which builds sharp instincts for lightweight frontend code and fast loads.',
  },
  {
    title: 'End-to-End Ownership',
    body: 'Wiring pins, calibrating thresholds, and watching a physical mechanism respond proves real systems must stand on their own.',
  },
];

export const PMUN_PILLARS = [
  {
    index: '01',
    title: 'Deep Context',
    body: 'Going beyond headlines into post-conflict food insecurity, agricultural recovery, supply-chain bottlenecks, and early-warning policy.',
  },
  {
    index: '02',
    title: 'Drafting & Precision',
    body: 'Turning broad ideals into actionable resolution clauses where every word carries real weight—just like crisp software specs.',
  },
  {
    index: '03',
    title: 'Composure Under Pushback',
    body: 'Responding directly to floor challenges with structured logic and verified facts rather than rushing or raising volume.',
  },
];

export const CASE_STUDY_PILLARS = [
  {
    title: 'Root-Cause Mapping',
    body: 'Tracing the exact sequence of missing safeguards, warnings, and systemic breakdowns rather than repeating surface summaries.',
  },
  {
    title: 'Quantified Timelines',
    body: 'Anchoring historical milestones and outcomes to verified facts and dates instead of vague commentary.',
  },
  {
    title: 'Presentation for Fast Reading',
    body: 'Structuring dense research with crisp hierarchy, scannable sections, and logical flow so readers absorb the full picture quickly.',
  },
];

export const STUDY_BLOCKS = [
  {
    label: 'Daytime Blocks',
    focus: 'Concepts, practice sets & active recall across core subjects',
  },
  {
    label: 'Evening Sprints',
    focus: 'Tight page and question targets that force measurable progress',
  },
  {
    label: 'Feedback Loops',
    focus: 'Reviewing mistakes early instead of letting weak spots pile up',
  },
];

