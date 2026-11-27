import type { CategorySlug } from '../types/store'

export function LisheSparkle({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 1C12.9 7.8 16.2 11.1 23 12C16.2 12.9 12.9 16.2 12 23C11.1 16.2 7.8 12.9 1 12C7.8 11.1 11.1 7.8 12 1Z" />
    </svg>
  )
}

export function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function LisheWordmark({
  compact = false,
  light = false,
  className = '',
}: {
  compact?: boolean
  light?: boolean
  className?: string
}) {
  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <img
        src="/images/lishe-logo.png"
        alt="LISHÉ BEAUTY CO."
        className={`object-contain transition-transform duration-300 ${
          compact ? 'h-11 w-auto sm:h-12' : 'h-24 w-auto sm:h-28'
        } ${light ? 'brightness-125 contrast-105' : 'drop-shadow-[0_1px_6px_rgba(92,54,32,0.10)]'}`}
      />
    </div>
  )
}

export function CategoryLineIcon({
  category,
  className = 'w-8 h-8',
}: {
  category: CategorySlug
  className?: string
}) {
  switch (category) {
    case 'fragrance':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect
            x="13"
            y="17"
            width="22"
            height="23"
            rx="3.5"
            fill="#E7CCB5"
            fillOpacity="0.45"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          <rect
            x="16"
            y="22"
            width="16"
            height="14"
            rx="1.5"
            fill="#FBF6F1"
            fillOpacity="0.65"
            stroke="currentColor"
            strokeWidth="1.05"
          />
          <path d="M19 17V13.5H29V17" stroke="currentColor" strokeWidth="1.35" />
          <rect
            x="17.5"
            y="7"
            width="13"
            height="6.5"
            rx="1.5"
            fill="#D89B6C"
            fillOpacity="0.35"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          <line x1="24" y1="17" x2="24" y2="22" stroke="currentColor" strokeWidth="1" opacity="0.6" />
          <path
            d="M24 25.5L24.8 28.2L27.5 29L24.8 29.8L24 32.5L23.2 29.8L20.5 29L23.2 28.2Z"
            fill="currentColor"
          />
        </svg>
      )
    case 'skincare':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M11 22H37V32.5C37 36.2 33.8 39 24 39C14.2 39 11 36.2 11 32.5V22Z"
            fill="#E7CCB5"
            fillOpacity="0.48"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          <rect
            x="10"
            y="16.5"
            width="28"
            height="5.5"
            rx="2"
            fill="#D89B6C"
            fillOpacity="0.35"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          <path
            d="M15 16.5C15 12.8 18.8 10.5 24 10.5C29.2 10.5 33 12.8 33 16.5"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          <path
            d="M17.5 28.5C20 30.2 28 30.2 30.5 28.5"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <circle cx="24" cy="25.5" r="1.3" fill="currentColor" />
        </svg>
      )
    case 'haircare':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M15 9C19.5 14.5 12.5 22.5 17 29.5C19.5 33.5 18 37.5 16 39"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M23.5 7.5C28 13.5 20.5 22 25.5 29.5C28 33.5 26.5 37.5 24.5 39.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M32 9.5C36 15 29.5 22.5 33.5 29.5C35.5 33 34.5 37 33 39"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M36 10L36.7 12.3L39 13L36.7 13.7L36 16L35.3 13.7L33 13L35.3 12.3Z"
            fill="#B5683C"
          />
          <circle cx="13" cy="18" r="1.4" fill="#D89B6C" />
        </svg>
      )
    case 'bodycare':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M15.5 21.5C15.5 18.5 18 16.5 24 16.5C30 16.5 32.5 18.5 32.5 21.5V36.5C32.5 38.2 31.2 39.5 29.5 39.5H18.5C16.8 39.5 15.5 38.2 15.5 36.5V21.5Z"
            fill="#E7CCB5"
            fillOpacity="0.48"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          <rect
            x="19"
            y="12.5"
            width="10"
            height="4"
            rx="1"
            fill="#D89B6C"
            fillOpacity="0.35"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <path d="M24 8.5V12.5" stroke="currentColor" strokeWidth="1.35" />
          <path
            d="M20 8.5H30.5L33 10.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="18.5"
            y="24"
            width="11"
            height="9"
            rx="1"
            fill="#FBF6F1"
            fillOpacity="0.65"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      )
    case 'makeup':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M19.5 18.5V11C19.5 9.2 23 6.8 26.2 8.2C27.8 8.9 28.5 10.5 28.5 12.2V18.5"
            fill="#C97D6E"
            fillOpacity="0.42"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          <rect
            x="17.5"
            y="18.5"
            width="13"
            height="6.5"
            rx="1"
            fill="#D89B6C"
            fillOpacity="0.38"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          <rect
            x="16"
            y="25"
            width="16"
            height="14.5"
            rx="2"
            fill="#E7CCB5"
            fillOpacity="0.52"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          <line x1="20" y1="29.5" x2="28" y2="29.5" stroke="currentColor" strokeWidth="1" opacity="0.55" />
        </svg>
      )
  }
}
