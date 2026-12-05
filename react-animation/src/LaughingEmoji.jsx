import './LaughingEmoji.css';

export default function LaughingEmoji({ size = 80, isLaughing = true }) {
  return (
    <div
      className={`emoji-wrapper ${isLaughing ? 'animate-laugh' : ''}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label="Laughing face with tears of joy"
    >
      <svg viewBox="0 0 100 100" width="100%" height="100%">
        {/* Face Gradient */}
        <defs>
          <radialGradient id="faceGrad" cx="40%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#FFE66D" />
            <stop offset="70%" stopColor="#FFCA28" />
            <stop offset="100%" stopColor="#FFA000" />
          </radialGradient>
        </defs>

        {/* Base Circle */}
        <circle cx="50" cy="50" r="45" fill="url(#faceGrad)" />

        {/* Eyebrows */}
        <path
          d="M 24 28 Q 33 21 42 27"
          fill="none"
          stroke="#5D4037"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M 58 27 Q 67 21 76 28"
          fill="none"
          stroke="#5D4037"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Squinting Laughing Eyes */}
        <path
          d="M 24 41 L 39 36 L 26 46"
          fill="none"
          stroke="#5D4037"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 76 41 L 61 36 L 74 46"
          fill="none"
          stroke="#5D4037"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Open Laughing Mouth */}
        <g className="emoji-mouth">
          <path
            d="M 24 55 Q 50 58 76 55 C 76 82 24 82 24 55 Z"
            fill="#5D4037"
          />
          {/* Teeth */}
          <path
            d="M 26 56 Q 50 59 74 56 L 72 62 Q 50 64 28 62 Z"
            fill="#FFFFFF"
          />
          {/* Tongue */}
          <path
            d="M 35 73 Q 50 65 65 73 C 60 80 40 80 35 73 Z"
            fill="#FF5252"
          />
        </g>

        {/* Left Tear */}
        <path
          className="tear tear-left"
          d="M 20 46 C 12 52 8 60 13 64 C 18 68 24 61 20 46 Z"
          fill="#29B6F6"
        />

        {/* Right Tear */}
        <path
          className="tear tear-right"
          d="M 80 46 C 88 52 92 60 87 64 C 82 68 76 61 80 46 Z"
          fill="#29B6F6"
        />
      </svg>
    </div>
  );
}