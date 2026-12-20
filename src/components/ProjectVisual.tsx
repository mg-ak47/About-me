import type { ProjectVisualVariant } from '../types/portfolio';

interface ProjectVisualProps {
  variant: ProjectVisualVariant;
  className?: string;
}

export function ProjectVisual({ variant, className = '' }: ProjectVisualProps) {
  switch (variant) {
    case 'workflow':
      return (
        <svg
          viewBox="0 0 640 360"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="Abstract diagram of automated AI workflow nodes and calm dashboard layers"
          className={`w-full h-full block ${className}`}
        >
          <rect width="640" height="360" fill="#080D1C" />
          <path
            d="M0,295 C140,235 280,335 450,260 C540,222 595,248 640,232 L640,360 L0,360 Z"
            fill="#E50938"
            fillOpacity="0.24"
          />
          <rect x="44" y="48" width="166" height="122" rx="16" fill="#0C1328" stroke="#1E2B4D" strokeWidth="1.5" />
          <rect x="64" y="72" width="68" height="10" rx="5" fill="#F5CE1B" />
          <rect x="64" y="96" width="126" height="8" rx="4" fill="#1E2B4D" />
          <rect x="64" y="114" width="102" height="8" rx="4" fill="#1A2645" />
          <rect x="64" y="136" width="84" height="16" rx="8" fill="#1D6BFF" fillOpacity="0.28" />

          <path d="M210 109 C248 109, 250 162, 286 162" stroke="#1D6BFF" strokeWidth="2.5" strokeDasharray="6 6" fill="none" />

          <rect x="286" y="88" width="182" height="148" rx="18" fill="#0C1328" stroke="#1E2B4D" strokeWidth="1.5" />
          <circle cx="318" cy="122" r="14" fill="#E50938" />
          <path d="M312 122 L316 126 L325 117" stroke="#F5CE1B" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="342" y="112" width="102" height="10" rx="5" fill="#F5F5F7" fillOpacity="0.88" />
          <rect x="342" y="128" width="76" height="7" rx="3.5" fill="#66A3FF" />
          <rect x="308" y="158" width="138" height="12" rx="6" fill="#1E2B4D" />
          <rect x="308" y="158" width="96" height="12" rx="6" fill="#F5CE1B" />
          <rect x="308" y="184" width="138" height="10" rx="5" fill="#1E2B4D" />
          <rect x="308" y="204" width="108" height="10" rx="5" fill="#1E2B4D" />

          <path d="M468 162 C502 162, 504 128, 532 128" stroke="#F5CE1B" strokeWidth="2.5" fill="none" />
          <rect x="524" y="86" width="76" height="84" rx="16" fill="#190710" stroke="#E50938" strokeOpacity="0.6" />
          <path d="M542 140 L554 124 L564 132 L582 108" stroke="#F5CE1B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );

    case 'clinic':
      return (
        <svg
          viewBox="0 0 640 360"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="Clean layout wireframe for a private orthopedic clinic website"
          className={`w-full h-full block ${className}`}
        >
          <rect width="640" height="360" fill="#070B18" />
          <path
            d="M0,260 C180,320 420,210 640,280 L640,360 L0,360 Z"
            fill="#1D6BFF"
            fillOpacity="0.22"
          />
          <rect x="86" y="46" width="468" height="264" rx="20" fill="#0C1328" stroke="#1E2B4D" strokeWidth="1.5" />
          <rect x="86" y="46" width="468" height="44" rx="20" fill="#111A36" />
          <rect x="116" y="64" width="84" height="8" rx="4" fill="#F5F5F7" fillOpacity="0.88" />
          <rect x="448" y="60" width="76" height="16" rx="8" fill="#F5CE1B" />

          <rect x="118" y="120" width="210" height="20" rx="6" fill="#F5F5F7" fillOpacity="0.92" />
          <rect x="118" y="150" width="180" height="10" rx="5" fill="#66A3FF" fillOpacity="0.7" />
          <rect x="118" y="168" width="154" height="10" rx="5" fill="#465880" />
          <rect x="118" y="200" width="112" height="32" rx="16" fill="#E50938" />
          <rect x="118" y="248" width="188" height="32" rx="10" fill="#111A36" stroke="#1E2B4D" />

          <rect x="364" y="116" width="158" height="164" rx="16" fill="#190710" stroke="#421226" />
          <circle cx="443" cy="176" r="28" fill="#2A0917" stroke="#E50938" strokeOpacity="0.7" />
          <rect x="438" y="160" width="10" height="32" rx="3" fill="#F5CE1B" />
          <rect x="427" y="171" width="32" height="10" rx="3" fill="#F5CE1B" />
          <rect x="394" y="224" width="98" height="9" rx="4.5" fill="#F5F5F7" fillOpacity="0.78" />
          <rect x="406" y="242" width="74" height="8" rx="4" fill="#9AA4C2" />
        </svg>
      );

    case 'ca-portal':
      return (
        <svg
          viewBox="0 0 640 360"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="Structured portal diagram for a chartered accountant firm"
          className={`w-full h-full block ${className}`}
        >
          <rect width="640" height="360" fill="#14050B" />
          <path
            d="M0,290 C200,220 420,340 640,260 L640,360 L0,360 Z"
            fill="#E50938"
            fillOpacity="0.22"
          />
          <rect x="64" y="54" width="512" height="250" rx="20" fill="#1A0810" stroke="#421226" strokeWidth="1.5" />
          <rect x="96" y="88" width="142" height="184" rx="14" fill="#0C1328" stroke="#1E2B4D" />
          <rect x="116" y="112" width="84" height="9" rx="4.5" fill="#F5CE1B" />
          <rect x="116" y="138" width="102" height="8" rx="4" fill="#324678" />
          <rect x="116" y="160" width="92" height="8" rx="4" fill="#253459" />
          <rect x="116" y="182" width="100" height="8" rx="4" fill="#253459" />
          <rect x="116" y="204" width="76" height="8" rx="4" fill="#253459" />

          <rect x="262" y="88" width="282" height="74" rx="14" fill="#240A16" />
          <rect x="284" y="112" width="120" height="12" rx="6" fill="#F5F5F7" fillOpacity="0.88" />
          <rect x="284" y="134" width="220" height="8" rx="4" fill="#9AA4C2" />

          <rect x="262" y="180" width="134" height="92" rx="14" fill="#0C1328" stroke="#1E2B4D" />
          <rect x="284" y="204" width="60" height="8" rx="4" fill="#66A3FF" />
          <rect x="284" y="224" width="90" height="24" rx="6" fill="#1D6BFF" fillOpacity="0.32" />

          <rect x="410" y="180" width="134" height="92" rx="14" fill="#14060D" stroke="#421226" />
          <rect x="432" y="242" width="18" height="14" rx="4" fill="#1D6BFF" />
          <rect x="458" y="226" width="18" height="30" rx="4" fill="#9E0628" />
          <rect x="484" y="208" width="18" height="48" rx="4" fill="#E50938" />
          <rect x="510" y="196" width="18" height="60" rx="4" fill="#F5CE1B" />
        </svg>
      );

    case 'tictactoe':
      return (
        <svg
          viewBox="0 0 640 360"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="Illustration of a TFT touchscreen Tic-Tac-Toe game paired with an 8x8 LED matrix scoreboard"
          className={`w-full h-full block ${className}`}
        >
          <rect width="640" height="360" fill="#080D1C" />
          <path
            d="M0,305 C180,255 380,340 640,275 L640,360 L0,360 Z"
            fill="#1D6BFF"
            fillOpacity="0.22"
          />
          <rect x="64" y="64" width="236" height="232" rx="22" fill="#0C1328" stroke="#1E2B4D" strokeWidth="2" />
          <rect x="88" y="88" width="188" height="184" rx="12" fill="#07060B" />
          <line x1="150" y1="100" x2="150" y2="260" stroke="#1E2B4D" strokeWidth="3" />
          <line x1="214" y1="100" x2="214" y2="260" stroke="#1E2B4D" strokeWidth="3" />
          <line x1="100" y1="150" x2="264" y2="150" stroke="#1E2B4D" strokeWidth="3" />
          <line x1="100" y1="210" x2="264" y2="210" stroke="#1E2B4D" strokeWidth="3" />

          <path d="M108 110 L138 140 M138 110 L108 140" stroke="#E50938" strokeWidth="5" strokeLinecap="round" />
          <path d="M168 166 L198 196 M198 166 L168 196" stroke="#E50938" strokeWidth="5" strokeLinecap="round" />
          <path d="M228 224 L256 252 M256 224 L228 252" stroke="#E50938" strokeWidth="5" strokeLinecap="round" />
          <circle cx="242" cy="125" r="15" stroke="#66A3FF" strokeWidth="4.5" fill="none" />
          <circle cx="123" cy="238" r="15" stroke="#66A3FF" strokeWidth="4.5" fill="none" />

          <path d="M300 180 L358 180" stroke="#F5CE1B" strokeWidth="3" strokeDasharray="6 6" />
          <rect x="358" y="64" width="218" height="232" rx="22" fill="#0C1328" stroke="#1E2B4D" strokeWidth="2" />
          {Array.from({ length: 8 }).map((_, row) =>
            Array.from({ length: 8 }).map((__, col) => {
              const lit =
                (row === 1 && (col === 2 || col === 5)) ||
                (row === 2 && (col === 2 || col === 5)) ||
                (row === 4 && col >= 1 && col <= 6) ||
                (row === 5 && (col === 2 || col === 5)) ||
                (row === 6 && col >= 3 && col <= 4);
              return (
                <circle
                  key={`${row}-${col}`}
                  cx={392 + col * 21.5}
                  cy={102 + row * 22}
                  r="6"
                  fill={lit ? '#F5CE1B' : '#1A2440'}
                />
              );
            })
          )}
        </svg>
      );

    case 'pmun':
      return (
        <svg
          viewBox="0 0 640 360"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="Stylized podium waves symbolizing PMUN diplomacy and FAO committee representation"
          className={`w-full h-full block ${className}`}
        >
          <rect width="640" height="360" fill="#14050B" />
          <path
            d="M0,250 C160,190 320,310 640,220 L640,360 L0,360 Z"
            fill="#E50938"
            fillOpacity="0.28"
          />
          <circle cx="320" cy="180" r="118" stroke="#1D6BFF" strokeOpacity="0.45" strokeWidth="1.5" fill="none" />
          <circle cx="320" cy="180" r="84" stroke="#E50938" strokeOpacity="0.65" strokeWidth="1.5" fill="none" />
          <ellipse cx="320" cy="180" rx="118" ry="44" stroke="#66A3FF" strokeOpacity="0.5" strokeWidth="1.5" fill="none" />
          <line x1="202" y1="180" x2="438" y2="180" stroke="#421226" strokeWidth="1.5" />
          <rect x="260" y="138" width="120" height="84" rx="16" fill="#0C1328" stroke="#F5CE1B" strokeOpacity="0.7" strokeWidth="1.5" />
          <text
            x="320"
            y="182"
            textAnchor="middle"
            fill="#F5CE1B"
            fontFamily="Bricolage Grotesque, system-ui, sans-serif"
            fontWeight="700"
            fontSize="36"
          >
            #4
          </text>
          <text
            x="320"
            y="206"
            textAnchor="middle"
            fill="#66A3FF"
            fontFamily="JetBrains Mono, monospace"
            fontSize="11"
            letterSpacing="2"
          >
            YEMEN · FAO
          </text>
        </svg>
      );

    case 'bhopal':
      return (
        <svg
          viewBox="0 0 640 360"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="Structured timeline and root-cause analysis diagram"
          className={`w-full h-full block ${className}`}
        >
          <rect width="640" height="360" fill="#0A0D18" />
          <path
            d="M0,295 C210,235 430,330 640,255 L640,360 L0,360 Z"
            fill="#1D6BFF"
            fillOpacity="0.18"
          />
          <line x1="88" y1="176" x2="552" y2="176" stroke="#E50938" strokeWidth="3" strokeLinecap="round" />
          {[120, 250, 380, 510].map((cx, idx) => (
            <g key={cx}>
              <circle cx={cx} cy="176" r="10" fill={idx === 2 ? '#F5CE1B' : '#0A0D18'} stroke={idx === 2 ? '#F5CE1B' : '#FF2A58'} strokeWidth="3" />
              <rect
                x={cx - 56}
                y={idx % 2 === 0 ? 78 : 206}
                width="112"
                height="72"
                rx="14"
                fill="#0C1328"
                stroke="#1E2B4D"
                strokeWidth="1.5"
              />
              <rect x={cx - 38} y={idx % 2 === 0 ? 98 : 226} width="54" height="8" rx="4" fill={idx % 2 === 0 ? '#F5CE1B' : '#66A3FF'} />
              <rect x={cx - 38} y={idx % 2 === 0 ? 116 : 244} width="76" height="7" rx="3.5" fill="#7D88A8" />
              <rect x={cx - 38} y={idx % 2 === 0 ? 130 : 258} width="60" height="7" rx="3.5" fill="#475373" />
            </g>
          ))}
        </svg>
      );
  }
}
