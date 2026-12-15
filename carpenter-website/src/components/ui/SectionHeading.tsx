import { cn } from "../../lib/utils"

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  intro?: string
  align?: "left" | "center"
  light?: boolean
}

export default function SectionHeading({ eyebrow, title, intro, align = "left", light }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow && (
        <p className={cn("mb-3 text-sm font-semibold tracking-[0.2em] uppercase", light ? "text-honey" : "text-ember")}>
          {eyebrow}
        </p>
      )}
      <h2 className={cn("font-display text-3xl font-semibold sm:text-4xl lg:text-5xl", light ? "text-cream" : "text-bark")}>
        {title}
      </h2>
      {intro && <p className={cn("mt-4 text-lg", light ? "text-cream/80" : "text-stone")}>{intro}</p>}
    </div>
  )
}
