import React, { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, Menu, X, Hammer, Layers, Calculator, Phone } from "lucide-react"

export interface NavItem {
  label: string
  href: string
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Transformations", href: "#transformations" },
  { label: "AI Studio", href: "#design" },
  { label: "Portfolio", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#inquiry" },
]

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMobileMenuOpen(false)
    const targetId = href.replace("#", "")
    if (targetId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }
    const el = document.getElementById(targetId)
    if (el) {
      const navOffset = 70
      const elementPosition = el.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - navOffset
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#faf8f5]/95 backdrop-blur-md shadow-sm border-b border-stone-200/80 py-2.5"
          : "bg-transparent py-2.5 sm:py-3"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo Section */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="flex items-center gap-2.5 group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-stone-900 text-amber-400 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <Hammer className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-xl font-bold tracking-tight text-stone-900 leading-none">
              Craft <span className="text-amber-700">&</span> Grain
            </span>
            <span className="text-[10px] uppercase tracking-widest text-stone-500 font-semibold mt-0.5">
              Master Woodcraft Studio
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-xs font-semibold text-stone-700 hover:text-amber-800 transition-colors uppercase tracking-wider flex items-center gap-1.5"
            >
              <span>{item.label}</span>
              {item.href === "#design" && (
                <span className="px-1.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-800 text-[9px] font-bold tracking-normal uppercase">
                  Soon
                </span>
              )}
            </a>
          ))}
        </div>

        {/* Desktop CTA Action */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="#inquiry"
            onClick={(e) => handleNavClick(e, "#inquiry")}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-stone-700 hover:text-stone-950 border border-stone-300 hover:border-stone-400 transition-all"
          >
            Book Consultation
          </a>
          <a
            href="#design"
            onClick={(e) => handleNavClick(e, "#design")}
            className="px-5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-amber-300 text-xs font-bold shadow-md shadow-stone-900/10 flex items-center gap-1.5 transition-all hover:scale-105"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>AI Studio</span>
            <span className="px-1.5 py-0.2 rounded-full bg-amber-400/20 text-amber-300 text-[9px] font-semibold border border-amber-400/30">
              Soon
            </span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl bg-stone-100 text-stone-800 hover:bg-stone-200 transition-colors"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#faf8f5] border-b border-stone-200 px-6 py-6 shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="text-sm font-semibold text-stone-800 hover:text-amber-800 py-1 flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  {item.href === "#design" && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-800 text-[10px] font-bold">
                      Coming Soon
                    </span>
                  )}
                </a>
              ))}
              <div className="pt-4 border-t border-stone-200 flex flex-col gap-2">
                <a
                  href="#design"
                  onClick={(e) => handleNavClick(e, "#design")}
                  className="w-full py-3 rounded-xl bg-stone-900 text-amber-300 font-bold text-center text-xs shadow-md flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>AI Furniture Studio (Coming Soon)</span>
                </a>
                <a
                  href="#inquiry"
                  onClick={(e) => handleNavClick(e, "#inquiry")}
                  className="w-full py-3 rounded-xl bg-white border border-stone-300 text-stone-800 font-bold text-center text-xs"
                >
                  Book In-Home Consultation
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar