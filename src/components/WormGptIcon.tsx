import React from 'react';

interface WormGptIconProps {
  className?: string;
  size?: number | string;
}

export default function WormGptIcon({ className = '', size = 24 }: WormGptIconProps) {
  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`} style={{ width: size, height: size }}>
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Cyber hacker neon gradients */}
          <linearGradient id="wormGptGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#388bfd" />
            <stop offset="50%" stopColor="#8957e5" />
            <stop offset="100%" stopColor="#2ea44f" />
          </linearGradient>

          <linearGradient id="cyberBackGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0d1117" />
            <stop offset="100%" stopColor="#161b22" />
          </linearGradient>

          <filter id="cyberGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer glowing network grid ring (Lordicon animated spin style) */}
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="url(#wormGptGrad)"
          strokeWidth="1.5"
          strokeDasharray="15, 10, 5, 10, 25, 10"
          className="origin-center"
          style={{
            animation: 'wormGptRingSpin 12s linear infinite',
            opacity: 0.85
          }}
        />

        {/* Reverse rotating inner dash ring */}
        <circle
          cx="50"
          cy="50"
          r="38"
          fill="none"
          stroke="#8957e5"
          strokeWidth="1"
          strokeDasharray="5, 8, 12, 5"
          className="origin-center"
          style={{
            animation: 'wormGptRingSpinRev 8s linear infinite',
            opacity: 0.6
          }}
        />

        {/* Matrix background hex/shield shape */}
        <polygon
          points="50,15 82,32 82,68 50,85 18,68 18,32"
          fill="url(#cyberBackGrad)"
          stroke="url(#wormGptGrad)"
          strokeWidth="2"
          filter="url(#cyberGlow)"
        />

        {/* Digital Worm Segment Nodes (The Hacking Worm body segments) */}
        <g style={{ animation: 'wormGptWiggle 3.5s ease-in-out infinite' }} className="origin-center">
          {/* Tail Segment */}
          <circle
            cx="32"
            cy="62"
            r="4.5"
            fill="#2ea44f"
            style={{ animation: 'wormGptPulseNode 2s infinite ease-in-out', animationDelay: '0.6s' }}
          />
          <path
            d="M 32,62 Q 38,65 44,58"
            fill="none"
            stroke="#2ea44f"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.8"
          />

          {/* Body Segment 2 */}
          <circle
            cx="44"
            cy="58"
            r="6"
            fill="url(#wormGptGrad)"
            style={{ animation: 'wormGptPulseNode 2s infinite ease-in-out', animationDelay: '0.3s' }}
          />
          <path
            d="M 44,58 Q 50,48 56,52"
            fill="none"
            stroke="url(#wormGptGrad)"
            strokeWidth="4.5"
            strokeLinecap="round"
          />

          {/* Body Segment 1 (Core) */}
          <circle
            cx="56"
            cy="52"
            r="7.5"
            fill="url(#wormGptGrad)"
            filter="url(#cyberGlow)"
            style={{ animation: 'wormGptPulseNode 2s infinite ease-in-out' }}
          />
          <path
            d="M 56,52 Q 62,42 66,35"
            fill="none"
            stroke="url(#wormGptGrad)"
            strokeWidth="5.5"
            strokeLinecap="round"
          />

          {/* Cybernetic Neural Head (Worm head/Hacker mask) */}
          <g transform="translate(68, 33)">
            {/* Main digital eye / Hacker target circle */}
            <circle
              cx="0"
              cx-=""
              cy="0"
              r="7.5"
              fill="#0d1117"
              stroke="#388bfd"
              strokeWidth="2"
            />
            {/* Glowing core eye spot */}
            <circle
              cx="0"
              cy="0"
              r="3.5"
              fill="#2ea44f"
              filter="url(#cyberGlow)"
              style={{ animation: 'wormGptFlicker 1.8s infinite' }}
            />
            {/* Cyber feeler antenna 1 */}
            <path
              d="M -3,-7 Q -8,-15 -2,-20"
              fill="none"
              stroke="#388bfd"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            {/* Cyber feeler antenna 2 */}
            <path
              d="M 3,-7 Q 8,-15 15,-12"
              fill="none"
              stroke="#8957e5"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* Foreground target crosshairs overlay (FlatIcon aesthetic detail) */}
        <line x1="15" y1="50" x2="25" y2="50" stroke="#388bfd" strokeWidth="1" opacity="0.4" />
        <line x1="75" y1="50" x2="85" y2="50" stroke="#388bfd" strokeWidth="1" opacity="0.4" />
        <line x1="50" y1="15" x2="50" y2="25" stroke="#388bfd" strokeWidth="1" opacity="0.4" />
        <line x1="50" y1="75" x2="50" y2="85" stroke="#388bfd" strokeWidth="1" opacity="0.4" />
      </svg>

      {/* Embedded CSS animation effects to handle complex Lordicon behavior natively in sandbox */}
      <style>{`
        @keyframes wormGptRingSpin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes wormGptRingSpinRev {
          0% { transform: rotate(360deg); }
          100% { transform: rotate(0deg); }
        }
        @keyframes wormGptWiggle {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(-1px, 1.5px) scale(1.02) rotate(-1deg); }
          66% { transform: translate(1.5px, -1px) scale(0.98) rotate(1deg); }
        }
        @keyframes wormGptPulseNode {
          0%, 100% { transform: scale(1); filter: brightness(1); }
          50% { transform: scale(1.15); filter: brightness(1.3) drop-shadow(0 0 4px var(--tw-shadow-color, rgba(56,139,253,0.4))); }
        }
        @keyframes wormGptFlicker {
          0%, 100%, 80%, 82%, 84%, 90% { opacity: 1; transform: scale(1); }
          81%, 83%, 85%, 89% { opacity: 0.25; transform: scale(0.8); }
        }
      `}</style>
    </div>
  );
}
