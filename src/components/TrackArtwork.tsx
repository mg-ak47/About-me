import type { AudioTrack } from '../utils/audioLogic';

interface TrackArtworkProps {
  track: AudioTrack;
  className?: string;
}

export function TrackArtwork({ track, className = 'w-full h-full' }: TrackArtworkProps) {
  if (track.coverArt) {
    return (
      <img
        src={track.coverArt}
        alt={`${track.title} album cover art — ${track.artist}`}
        className={`object-cover ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`${track.title} evening beach sundown & night city cover art`}
      className={`relative overflow-hidden bg-gradient-to-b from-[#FF5E7E] via-[#7A2352] to-[#091826] ${className}`}
    >
      <svg
        viewBox="0 0 240 240"
        className="w-full h-full block"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="sundown-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2A1237" />
            <stop offset="35%" stopColor="#B83B4A" />
            <stop offset="62%" stopColor="#FF7A6B" />
            <stop offset="76%" stopColor="#FFB347" />
            <stop offset="100%" stopColor="#091826" />
          </linearGradient>
          <linearGradient id="sundown-sun" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFE082" />
            <stop offset="65%" stopColor="#FFB347" />
            <stop offset="100%" stopColor="#FF5E7E" />
          </linearGradient>
          <linearGradient id="sundown-sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B3B54" />
            <stop offset="100%" stopColor="#091826" />
          </linearGradient>
        </defs>

        <rect width="240" height="240" fill="url(#sundown-sky)" />

        {/* Setting Sun */}
        <circle cx="120" cy="134" r="46" fill="url(#sundown-sun)" />

        {/* Distant Night City Skyline Silhouette on Horizon */}
        <path
          d="M0,154 L14,154 L14,132 L24,132 L24,154 L34,154 L34,122 L46,122 L46,154 L56,154 L56,138 L68,138 L68,154 L172,154 L172,135 L184,135 L184,154 L194,154 L194,118 L208,118 L208,154 L218,154 L218,136 L230,136 L230,154 L240,154 L240,162 L0,162 Z"
          fill="#150C24"
          opacity="0.72"
        />

        {/* Twilight Beach Ocean */}
        <rect x="0" y="154" width="240" height="86" fill="url(#sundown-sea)" />

        {/* Sun reflection on water */}
        <rect x="86" y="162" width="68" height="4" rx="2" fill="#FFB347" opacity="0.85" />
        <rect x="94" y="172" width="52" height="3.5" rx="1.75" fill="#FF7A6B" opacity="0.75" />
        <rect x="100" y="182" width="40" height="3" rx="1.5" fill="#FFB347" opacity="0.65" />
        <rect x="107" y="192" width="26" height="2.5" rx="1.25" fill="#38BDF8" opacity="0.65" />

        {/* Shore wave crest */}
        <path
          d="M0,204 Q60,192 120,206 T240,200 L240,240 L0,240 Z"
          fill="#0F0914"
          opacity="0.85"
        />
        <path
          d="M0,204 Q60,192 120,206 T240,200"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="2"
          opacity="0.7"
        />
      </svg>
    </div>
  );
}
