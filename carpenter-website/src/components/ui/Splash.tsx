import { useEffect, useState } from "react"
import Logo from "./Logo"

const FADE_MS = 1100

/**
 * Opening screen: the logo appears over a blurred, frosted view of the site,
 * then the blur and logo dissolve smoothly to reveal the page.
 */
export default function Splash() {
  const [phase, setPhase] = useState<"show" | "leave" | "gone">("show")

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const minShow = reduced ? 600 : 2200
    let cancelled = false
    let hideTimer: number | undefined

    document.body.style.overflow = "hidden"

    const minWait = new Promise<void>((r) => window.setTimeout(r, minShow))
    const loaded = new Promise<void>((r) => {
      if (document.readyState === "complete") r()
      else window.addEventListener("load", () => r(), { once: true })
    })
    const fontsReady = document.fonts?.ready ?? Promise.resolve()
    // Never keep people waiting more than 4s, even if something is slow.
    const timeout = new Promise<void>((r) => window.setTimeout(r, 4000))

    Promise.all([minWait, Promise.race([Promise.all([loaded, fontsReady]), timeout])]).then(() => {
      if (cancelled) return
      setPhase("leave")
      hideTimer = window.setTimeout(() => {
        setPhase("gone")
        document.body.style.overflow = ""
      }, FADE_MS + 100)
    })

    return () => {
      cancelled = true
      window.clearTimeout(hideTimer)
      document.body.style.overflow = ""
    }
  }, [])

  if (phase === "gone") return null

  return (
    <div
      className={`splash ${phase === "leave" ? "is-leaving" : ""}`}
      role="status"
      aria-label="Loading Craft & Grain"
      aria-hidden={phase === "leave"}
    >
      <div className="splash-content flex flex-col items-center">
        <div className="splash-logo">
          <Logo size="lg" />
        </div>
        <p className="splash-tagline mt-5 text-xs font-medium tracking-[0.35em] text-stone uppercase">
          Custom furniture &amp; interiors
        </p>
        <div className="splash-bar mt-8" aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  )
}
