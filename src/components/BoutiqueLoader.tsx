import { LisheSparkle } from './BrandIcons'

/**
 * Full-screen or section-level LISHÉ luxury orbital crest loader.
 */
export function BoutiqueLoader({
  fullscreen = false,
  label = 'Preparing your atelier selection...',
}: {
  fullscreen?: boolean
  label?: string
}) {
  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-[#F7EDE3] via-[#EFE0D2] to-[#E3C9B4] transition-opacity duration-500">
        <div className="relative flex h-36 w-36 items-center justify-center">
          {/* Outer rotating copper ring */}
          <div className="absolute inset-0 animate-[spin_6s_linear_infinite] rounded-full border border-dashed border-[#B5683C]/65" />
          {/* Middle counter-rotating ring with bright gold arc */}
          <div className="absolute inset-2.5 animate-[spin_2.6s_linear_infinite_reverse] rounded-full border-2 border-transparent border-t-[#B5683C] border-r-[#D89A6C]" />
          {/* Inner glowing halo */}
          <div className="absolute inset-5 animate-pulse rounded-full bg-[#FBF6F1]/80 shadow-[0_0_32px_rgba(181,104,60,0.28)] backdrop-blur-sm" />
          <img
            src="/images/lishe-logo.png"
            alt="LISHÉ BEAUTY CO."
            className="relative z-10 h-14 w-auto object-contain drop-shadow-sm"
          />
        </div>

        <div className="mt-6 flex items-center gap-2 text-xs font-medium tracking-[0.22em] text-[#593B29] uppercase">
          <LisheSparkle className="h-3 w-3 animate-pulse text-[#B5683C]" />
          <span>{label}</span>
          <LisheSparkle className="h-3 w-3 animate-pulse text-[#B5683C]" />
        </div>

        {/* Sleek copper shimmer bar */}
        <div className="mt-4 h-[2px] w-48 overflow-hidden rounded-full bg-[#D9C0AC]">
          <div className="h-full w-1/2 animate-[shimmerSweep_1.4s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-transparent via-[#B5683C] to-transparent" />
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative flex h-24 w-24 items-center justify-center">
        <div className="absolute inset-0 animate-[spin_5s_linear_infinite] rounded-full border border-dashed border-[#B5683C]/60" />
        <div className="absolute inset-2 animate-[spin_2.2s_linear_infinite_reverse] rounded-full border-2 border-transparent border-t-[#B5683C] border-l-[#D89A6C]" />
        <div className="absolute inset-4 rounded-full bg-[#FBF6F1]/85 shadow-inner" />
        <LisheSparkle className="relative z-10 h-6 w-6 animate-pulse text-[#B5683C]" />
      </div>
      <p className="mt-4 font-display text-xl italic text-[#593B29]">{label}</p>
    </div>
  )
}
