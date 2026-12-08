export function BackgroundArt() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Ambient Gradient Orbs (Artistic Mesh Glows with #20A4F3) */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[520px] rounded-full bg-gradient-to-br from-[#20A4F3]/18 via-[#20A4F3]/08 to-transparent blur-[120px]" />
      <div className="absolute top-[35%] -left-36 w-[520px] h-[520px] rounded-full bg-gradient-to-tr from-[#20A4F3]/12 via-[#60C5FA]/08 to-transparent blur-[110px]" />
      <div className="absolute top-[65%] -right-36 w-[580px] h-[580px] rounded-full bg-gradient-to-bl from-[#20A4F3]/14 via-sky-300/10 to-transparent blur-[130px]" />

      {/* Vector Line Art & Geometric Architectural Blueprint Elements */}
      <svg
        className="absolute inset-0 h-full w-full opacity-65"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
      >
        <defs>
          {/* Subtle Grid Pattern */}
          <pattern
            id="art-grid-pattern"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="rgb(15 23 42 / 0.035)"
              strokeWidth="1"
            />
            <circle
              cx="48"
              cy="48"
              r="1"
              fill="rgb(32 164 243 / 0.18)"
            />
          </pattern>

          {/* Linear Gradients for flowing art waves */}
          <linearGradient id="art-cyan-line" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#20A4F3" stopOpacity="0" />
            <stop offset="35%" stopColor="#20A4F3" stopOpacity="0.32" />
            <stop offset="70%" stopColor="#60C5FA" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#20A4F3" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="art-cyan-faint" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#20A4F3" stopOpacity="0" />
            <stop offset="50%" stopColor="#20A4F3" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#20A4F3" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Global Grid Overlay with subtle cyan nodes */}
        <rect width="100%" height="100%" fill="url(#art-grid-pattern)" />

        {/* Flowing Topological & Circuit Curve Artwork across the viewport */}
        <g className="stroke-[1.25]">
          <path
            d="M -100,160 Q 250,80 620,240 T 1300,180 T 1920,280"
            stroke="url(#art-cyan-line)"
            strokeDasharray="6 8"
          />
          <path
            d="M -50,220 Q 300,320 780,180 T 1500,260 T 2050,150"
            stroke="url(#art-cyan-faint)"
          />
          <path
            d="M 120,-80 Q 280,320 440,750 T 800,1200"
            stroke="url(#art-cyan-faint)"
            strokeDasharray="4 6"
          />
          <path
            d="M 1600,600 Q 1350,900 1100,1300 T 700,1800"
            stroke="url(#art-cyan-line)"
            strokeDasharray="5 7"
          />
        </g>

        {/* Decorative Technical Crosshairs (+) and Precision Coordinate Markers */}
        <g stroke="rgb(32 164 243 / 0.4)" strokeWidth="1.2">
          {/* Top Left Area */}
          <path d="M 64,120 h 12 M 70,114 v 12" />
          <circle cx="70" cy="120" r="14" stroke="rgb(32 164 243 / 0.15)" strokeWidth="1" fill="none" />
          <path d="M 240,420 h 10 M 245,415 v 10" />

          
          {/* Middle & Lower Coordinates */}
          <path d="M 140,820 h 10 M 145,815 v 10" />
        </g>

        {/* Corner Precision Tech Brackets (Top Corners) */}
        <g stroke="rgb(32 164 243 / 0.3)" strokeWidth="1.5">
          <path d="M 24,40 H 44 M 24,40 V 60" />
        </g>
      </svg>

      {/* Right-edge markers pinned with CSS so they keep to the viewport edge */}
      <div className="absolute right-[93px] top-[140px] h-10 w-10">
        <svg viewBox="0 0 40 40" className="h-full w-full" fill="none" stroke="rgb(32 164 243 / 0.4)" strokeWidth="1.2">
          <path d="M 13,20 H 27 M 20,13 V 27" />
          <circle cx="20" cy="20" r="18" stroke="rgb(32 164 243 / 0.16)" strokeWidth="1" strokeDasharray="3 3" />
        </svg>
      </div>

      <div className="absolute right-[154px] top-[840px] h-10 w-10">
        <svg viewBox="0 0 40 40" className="h-full w-full" fill="none" stroke="rgb(32 164 243 / 0.4)" strokeWidth="1.2">
          <path d="M 14,20 H 26 M 20,14 V 26" />
        </svg>
      </div>

      <div className="absolute right-[65px] top-[1400px] h-10 w-10">
        <svg viewBox="0 0 40 40" className="h-full w-full" fill="none" stroke="rgb(32 164 243 / 0.4)" strokeWidth="1.2">
          <path d="M 15,20 H 25 M 20,15 V 25" />
        </svg>
      </div>

      <div className="absolute right-6 top-10 h-5 w-5 border-r-[1.5px] border-t-[1.5px] border-[rgba(32,164,243,0.3)]" />
    </div>
  );
}

