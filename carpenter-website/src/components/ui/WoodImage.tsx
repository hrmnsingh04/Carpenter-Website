import { Hammer } from "lucide-react"
import { cn } from "../../lib/utils"

interface WoodImageProps {
  src?: string
  alt: string
  /** Small caption shown on the placeholder, e.g. "Photo coming soon" */
  label?: string
  className?: string
}

/**
 * Shows a real photo when `src` is given, otherwise a wood-grain placeholder
 * so the layout never shows a broken image.
 */
export default function WoodImage({ src, alt, label = "Photo coming soon", className }: WoodImageProps) {
  if (src) {
    return <img src={src} alt={alt} loading="lazy" className={cn("h-full w-full object-cover", className)} />
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn("wood-grain flex h-full w-full flex-col items-center justify-center gap-2 text-cream/80", className)}
    >
      <Hammer className="h-8 w-8" aria-hidden="true" />
      <span className="text-xs tracking-widest uppercase">{label}</span>
    </div>
  )
}
