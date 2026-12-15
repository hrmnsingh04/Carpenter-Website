import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { cn } from "../../lib/utils"

type Variant = "primary" | "outline" | "light"

const VARIANTS: Record<Variant, string> = {
  primary: "bg-honey text-bark hover:bg-oak",
  outline: "border-2 border-walnut text-walnut hover:bg-walnut hover:text-cream",
  light: "border-2 border-cream/70 text-cream hover:bg-cream hover:text-bark",
}

interface ButtonLinkProps {
  children: ReactNode
  variant?: Variant
  className?: string
  /** Internal route, e.g. "/contact" */
  to?: string
  /** External URL (opens in a new tab) */
  href?: string
}

export default function ButtonLink({ children, variant = "primary", className, to, href }: ButtonLinkProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold tracking-wide transition-colors",
    VARIANTS[variant],
    className
  )
  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    )
  }
  return (
    <Link to={to ?? "/"} className={classes}>
      {children}
    </Link>
  )
}
