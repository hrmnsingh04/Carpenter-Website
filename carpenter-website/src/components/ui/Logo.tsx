import { cn } from "../../lib/utils"

interface LogoProps {
  size?: "sm" | "lg"
  className?: string
}

/** Wood badge + wordmark. Used in the navbar and the loading screen. */
export default function Logo({ size = "sm", className }: LogoProps) {
  const large = size === "lg"
  return (
    <span className={cn("flex items-center", large ? "flex-col gap-5" : "gap-3", className)}>
      <span
        className={cn(
          "wood-grain flex items-center justify-center rounded-2xl font-display font-bold text-cream shadow-card",
          large ? "h-20 w-20 text-3xl" : "h-10 w-10 rounded-lg text-lg"
        )}
        aria-hidden="true"
      >
        C&amp;G
      </span>
      <span className={cn("font-display font-semibold text-bark", large ? "text-5xl" : "text-[1.7rem] leading-none")}>
        Craft <span className="text-ember italic">&amp;</span> Grain
      </span>
    </span>
  )
}
