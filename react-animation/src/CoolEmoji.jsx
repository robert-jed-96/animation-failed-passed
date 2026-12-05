import './CoolEmoji.css';

export default function CoolEmoji({ size = 80, isAnimating = true }) {
  return (
    <div
      className={`cool-emoji-wrapper ${isAnimating ? 'animate-cool' : ''}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label="Smiling face with sunglasses"
    >
      <svg viewBox="0 0 100 100" width="100%" height="100%">
        <defs>
          {/* Face Gradient */}
          <radialGradient id="coolFaceGrad" cx="40%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#FFE66D" />
            <stop offset="70%" stopColor="#FFCA28" />
            <stop offset="100%" stopColor="#FFA000" />
          </radialGradient>

          {/* Clip paths for lens shine */}
          <clipPath id="leftLensClip">
            <path d="M 14 33 L 46 33 L 44 50 C 43 56 36 59 29 59 C 21 59 15 55 15 48 Z" />
          </clipPath>
          <clipPath id="rightLensClip">
            <path d="M 54 33 L 86 33 L 85 48 C 85 55 79 59 71 59 C 64 59 57 56 56 50 Z" />
          </clipPath>
        </defs>

        {/* Base Circle */}
        <circle cx="50" cy="50" r="45" fill="url(#coolFaceGrad)" />

        {/* Confident Smirk / Smile */}
        <path
          className="cool-smile"
          d="M 32 69 Q 52 80 70 66"
          fill="none"
          stroke="#5D4037"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        {/* Sunglasses Group */}
        <g className="cool-shades">
          {/* Temple arms */}
          <path d="M 6 36 L 15 35" stroke="#1E1E1E" strokeWidth="4" strokeLinecap="round" />
          <path d="M 85 35 L 94 36" stroke="#1E1E1E" strokeWidth="4" strokeLinecap="round" />

          {/* Bridge */}
          <path
            d="M 45 36 Q 50 33 55 36"
            fill="none"
            stroke="#1E1E1E"
            strokeWidth="4.5"
            strokeLinecap="round"
          />

          {/* Left Lens */}
          <path
            d="M 14 33 L 46 33 L 44 50 C 43 56 36 59 29 59 C 21 59 15 55 15 48 Z"
            fill="#1E1E1E"
          />

          {/* Right Lens */}
          <path
            d="M 54 33 L 86 33 L 85 48 C 85 55 79 59 71 59 C 64 59 57 56 56 50 Z"
            fill="#1E1E1E"
          />

          {/* Animated Shine on Left Lens */}
          <g clipPath="url(#leftLensClip)">
            <rect
              className="lens-glint"
              x="0"
              y="25"
              width="10"
              height="40"
              fill="rgba(255, 255, 255, 0.35)"
              transform="skewX(-25)"
            />
          </g>

          {/* Animated Shine on Right Lens */}
          <g clipPath="url(#rightLensClip)">
            <rect
              className="lens-glint"
              x="40"
              y="25"
              width="10"
              height="40"
              fill="rgba(255, 255, 255, 0.35)"
              transform="skewX(-25)"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
