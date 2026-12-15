import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Link, NavLink, useLocation } from "react-router-dom"
import { Menu, X, Phone } from "lucide-react"
import Logo from "../ui/Logo"
import { NAV_ITEMS, SITE } from "../../data/site"
import { EASE } from "../../lib/motion"
import { cn } from "../../lib/utils"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "text-[15px] font-medium tracking-wide transition-colors duration-300 hover:text-ember",
      isActive ? "text-ember" : "text-bark"
    )

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-500",
        scrolled || open ? "border-line bg-cream/95 shadow-sm backdrop-blur" : "border-transparent bg-cream/80 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" aria-label="Craft & Grain — home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-walnut px-5 py-2 text-sm font-semibold text-cream transition-colors duration-300 hover:bg-bark"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call us
          </a>
        </nav>

        <button
          type="button"
          className="rounded-md p-2 text-bark md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="overflow-hidden border-t border-line bg-cream md:hidden"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <div className="px-6 pb-6">
              <ul className="flex flex-col">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to} className="border-b border-line/70">
                    <NavLink
                      to={item.to}
                      end={item.to === "/"}
                      className={({ isActive }) => cn(linkClass({ isActive }), "block py-4 text-lg")}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
              <a
                href={SITE.phoneHref}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-walnut px-5 py-3 text-sm font-semibold text-cream"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {SITE.phoneDisplay}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
