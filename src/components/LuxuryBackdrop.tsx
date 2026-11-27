import { useParallaxScroll } from './Motion'

/**
 * Multi-layered luxury parallax background with sunlit architectural shadows,
 * fine-art botanical rose illustrations, and drifting golden scent motes.
 */
export function LuxuryBackdrop({ variant = 'hero' }: { variant?: 'hero' | 'section' }) {
  const scrollY = useParallaxScroll()

  const slowLayer = Math.min(scrollY * 0.14, 110)
  const midLayer = Math.min(scrollY * -0.1, 0)
  const fastLayer = Math.min(scrollY * 0.22, 140)

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Subtle Plaster / Travertine Grain Overlay */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'radial-gradient(#3A2417 0.75px, transparent 0.75px), radial-gradient(#B5683C 0.6px, transparent 0.6px)',
          backgroundSize: '26px 26px',
          backgroundPosition: '0 0, 13px 13px',
        }}
      />

      {/* Layer 1: Architectural Window & Sunbeam Shadows */}
      <div
        style={{ transform: `translate3d(0, ${slowLayer}px, 0)` }}
        className="absolute inset-0 transition-transform duration-150 ease-out"
      >
        <div className="animate-sunlight-sway absolute -left-28 -top-36 h-[580px] w-[420px] rounded-full bg-[#68412A]/16 blur-3xl" />
        <div className="absolute left-[18%] -top-24 h-[620px] w-[140px] -rotate-[24deg] bg-gradient-to-b from-[#FFF9F2]/55 via-[#FFF6EC]/20 to-transparent blur-md" />
        <div className="absolute left-[34%] -top-20 h-[600px] w-[95px] -rotate-[24deg] bg-gradient-to-b from-[#FFF9F2]/45 via-[#FFF6EC]/12 to-transparent blur-md" />
        <div className="absolute right-[8%] -bottom-24 h-[440px] w-[440px] rounded-full bg-[#C68356]/18 blur-3xl" />
      </div>

      {/* Layer 2: Fine-Art Botanical Rose & Branch Illustration (Left & Right Corners) */}
      <svg
        viewBox="0 0 420 420"
        fill="none"
        style={{ transform: `translate3d(0, ${midLayer}px, 0)` }}
        className={`absolute -left-16 bottom-0 h-[340px] w-[340px] transition-transform duration-150 ease-out ${
          variant === 'hero' ? 'opacity-35 sm:opacity-45' : 'opacity-20'
        }`}
      >
        <defs>
          <linearGradient id="roseGradL" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D79E7C" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#8E583B" stopOpacity="0.25" />
          </linearGradient>
        </defs>
        {/* Botanical stem & delicate leaves */}
        <path
          d="M40 410 C95 320, 145 250, 235 165"
          stroke="#7A523B"
          strokeWidth="1.6"
          strokeOpacity="0.55"
        />
        <path
          d="M125 280 C90 250, 75 215, 110 195 C135 210, 145 245, 125 280 Z"
          fill="url(#roseGradL)"
          stroke="#7A523B"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
        <path
          d="M168 232 C205 235, 240 218, 245 190 C215 182, 185 198, 168 232 Z"
          fill="url(#roseGradL)"
          stroke="#7A523B"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
        {/* Layered Damask rose illustration */}
        <g transform="translate(245, 148)">
          <circle cx="0" cy="0" r="56" fill="#E8C7B2" fillOpacity="0.38" />
          <path
            d="M-42 6 C-45 -32, -8 -54, 24 -38 C52 -24, 54 18, 28 38 C2 56, -38 40, -42 6 Z"
            fill="#DFB69E"
            fillOpacity="0.48"
            stroke="#7A523B"
            strokeWidth="1.1"
            strokeOpacity="0.5"
          />
          <path
            d="M-26 -4 C-24 -28, 8 -36, 26 -16 C38 -2, 24 28, -2 28 C-22 28, -28 10, -26 -4 Z"
            fill="#C98E6C"
            fillOpacity="0.4"
            stroke="#7A523B"
            strokeWidth="1.1"
            strokeOpacity="0.5"
          />
          <path
            d="M-12 -2 C-8 -16, 12 -16, 16 -2 C18 10, 2 18, -8 10 Z"
            fill="#B5683C"
            fillOpacity="0.35"
            stroke="#7A523B"
            strokeWidth="1"
          />
        </g>
        {/* Baby's breath delicate floral buds */}
        {[
          [290, 96, 6],
          [320, 122, 5],
          [274, 68, 4.5],
          [340, 86, 4],
          [190, 124, 5],
        ].map(([cx, cy, r], i) => (
          <g key={i}>
            <line
              x1="235"
              y1="165"
              x2={cx}
              y2={cy}
              stroke="#7A523B"
              strokeWidth="0.8"
              strokeOpacity="0.45"
            />
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="#FFF9F2"
              fillOpacity="0.85"
              stroke="#9C6A4C"
              strokeWidth="0.8"
            />
          </g>
        ))}
      </svg>

      {/* Right Botanical Sprig */}
      <svg
        viewBox="0 0 360 360"
        fill="none"
        style={{ transform: `translate3d(0, ${fastLayer * 0.45}px, 0)` }}
        className={`absolute -right-12 -top-10 h-[300px] w-[300px] transition-transform duration-150 ease-out ${
          variant === 'hero' ? 'opacity-35 sm:opacity-45' : 'opacity-20'
        }`}
      >
        <path
          d="M340 12 C280 78, 232 130, 165 190"
          stroke="#7A523B"
          strokeWidth="1.4"
          strokeOpacity="0.5"
        />
        {[
          [276, 78, -22, 34, 13],
          [242, 114, 18, 30, 11],
          [214, 146, -28, 28, 10],
          [184, 174, 14, 24, 9],
        ].map(([cx, cy, rot, rx, ry], idx) => (
          <ellipse
            key={idx}
            cx={cx}
            cy={cy}
            rx={rx}
            ry={ry}
            transform={`rotate(${rot} ${cx} ${cy})`}
            fill="#D89E78"
            fillOpacity="0.28"
            stroke="#7A523B"
            strokeWidth="0.9"
            strokeOpacity="0.42"
          />
        ))}
      </svg>

      {/* Layer 3: Drifting Golden Shimmer Motes */}
      <div
        style={{ transform: `translate3d(0, ${fastLayer * -0.35}px, 0)` }}
        className="absolute inset-0"
      >
        <span className="animate-float-slow absolute left-[12%] top-[24%] h-2 w-2 rounded-full bg-[#D99A6A]/55 blur-[1px]" />
        <span className="animate-float-delayed absolute left-[46%] top-[18%] h-2.5 w-2.5 rounded-full bg-[#FFF7EC]/75 blur-[1px]" />
        <span className="animate-float-slow absolute right-[28%] bottom-[24%] h-2 w-2 rounded-full bg-[#B5683C]/45 blur-[1px]" />
        <span className="animate-float-delayed absolute right-[12%] top-[42%] h-3 w-3 rounded-full bg-[#F5D6B8]/70 blur-[1px]" />
      </div>
    </div>
  )
}
