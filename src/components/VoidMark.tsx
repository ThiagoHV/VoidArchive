export function VoidMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <span className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full drop-shadow-[0_0_14px_rgba(232,213,168,0.28)] transition-transform duration-500 ease-out group-hover:scale-105"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="vm-bg" cx="50%" cy="44%" r="68%">
            <stop offset="0%" stopColor="#131a28" />
            <stop offset="62%" stopColor="#070a11" />
            <stop offset="100%" stopColor="#030407" />
          </radialGradient>

          <linearGradient id="vm-border" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#475569" stopOpacity="0.75" />
            <stop offset="50%" stopColor="#273244" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#e8d5a8" stopOpacity="0.48" />
          </linearGradient>

          <radialGradient id="vm-lensing" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0" />
            <stop offset="54%" stopColor="#000000" stopOpacity="0" />
            <stop offset="59%" stopColor="#fff8e7" stopOpacity="0.95" />
            <stop offset="64%" stopColor="#f0d9a3" stopOpacity="0.72" />
            <stop offset="74%" stopColor="#e2e8f0" stopOpacity="0.26" />
            <stop offset="88%" stopColor="#94a3b8" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="vm-disk-outer" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.65" />
            <stop offset="22%" stopColor="#ffffff" stopOpacity="0.98" />
            <stop offset="52%" stopColor="#f3deb0" stopOpacity="0.92" />
            <stop offset="82%" stopColor="#e2e8f0" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.55" />
          </linearGradient>

          <linearGradient id="vm-disk-core" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.5" />
            <stop offset="30%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="65%" stopColor="#f7e7c2" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0.45" />
          </linearGradient>

          <filter id="vm-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="1.35" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <clipPath id="vm-back">
            <rect x="-40" y="-40" width="80" height="40" />
          </clipPath>
          <clipPath id="vm-front">
            <rect x="-40" y="0" width="80" height="40" />
          </clipPath>
        </defs>

        {/* Obsidian squircle tile */}
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="15"
          fill="url(#vm-bg)"
          stroke="url(#vm-border)"
          strokeWidth="1.6"
        />

        {/* Ambient starlight */}
        <circle cx="13.5" cy="14.5" r="1.1" fill="#f8fafc" opacity="0.82" />
        <circle cx="51" cy="14" r="0.95" fill="#f3dfb1" opacity="0.85" />
        <circle cx="49.5" cy="50.5" r="1.05" fill="#cbd5e1" opacity="0.62" />

        {/* Tilted 3D black-hole system */}
        <g transform="translate(32 32) rotate(-22)">
          {/* Back half of accretion disk */}
          <g clipPath="url(#vm-back)" opacity="0.78">
            <ellipse
              cx="0"
              cy="0"
              rx="25.5"
              ry="8.4"
              fill="none"
              stroke="url(#vm-disk-outer)"
              strokeWidth="3.6"
              opacity="0.42"
            />
            <ellipse
              cx="0"
              cy="0"
              rx="25.5"
              ry="8.4"
              fill="none"
              stroke="url(#vm-disk-core)"
              strokeWidth="1.6"
            />
          </g>

          {/* Feathered gravitational lensing halo */}
          <circle cx="0" cy="0" r="22.5" fill="url(#vm-lensing)" />

          {/* Pitch-black singularity core */}
          <circle cx="0" cy="0" r="12.6" fill="#020306" />

          {/* Incandescent photon rim & relativistic Doppler highlight */}
          <circle
            cx="0"
            cy="0"
            r="12.8"
            fill="none"
            stroke="#f4e0b2"
            strokeWidth="0.95"
            opacity="0.75"
          />
          <path
            d="M -9.2 -8.9 A 12.8 12.8 0 0 0 -9.2 8.9"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.95"
          />

          {/* Front luminous accretion stream sweeping in front of core */}
          <g clipPath="url(#vm-front)" filter="url(#vm-glow)">
            <ellipse
              cx="0"
              cy="0"
              rx="25.5"
              ry="8.4"
              fill="none"
              stroke="url(#vm-disk-outer)"
              strokeWidth="3.8"
              opacity="0.58"
            />
            <ellipse
              cx="0"
              cy="0"
              rx="25.5"
              ry="8.4"
              fill="none"
              stroke="url(#vm-disk-core)"
              strokeWidth="1.85"
            />
          </g>

          {/* Subtle orbiting photon spark around the event horizon */}
          <circle r="1.55" fill="#ffffff" opacity="0.95">
            <animateMotion
              dur="5.2s"
              repeatCount="indefinite"
              path="M -25.5 0 A 25.5 8.4 0 1 0 25.5 0 A 25.5 8.4 0 1 0 -25.5 0"
            />
          </circle>
        </g>
      </svg>
    </span>
  );
}
