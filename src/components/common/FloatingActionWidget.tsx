import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, Phone, Calculator, ArrowUp, X, Sparkles } from "lucide-react"

export const FloatingActionWidget: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      const currentScroll = window.scrollY
      setScrollProgress(totalScroll > 0 ? (currentScroll / totalScroll) * 100 : 0)
      setShowScrollTop(currentScroll > 400)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
      setIsOpen(false)
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {/* Floating Action Menu popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ duration: 0.2 }}
            className="bg-white/95 backdrop-blur-xl border border-[var(--wood)]/20 shadow-2xl rounded-2xl p-3 flex flex-col gap-2 min-w-[200px]"
          >
            <div className="text-[11px] font-semibold tracking-wider text-[var(--muted)] uppercase px-2 pt-1 pb-0.5">
              Quick Connect
            </div>

            <a
              href="https://wa.me/917973340793?text=Hi%20Avtar%20Singh%20Ji,%20I'd%20like%20to%20discuss%20a%20custom%20woodwork%20project!"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-emerald-50 text-gray-800 hover:text-emerald-700 transition-colors text-sm font-medium group"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-500 text-white flex items-center justify-center shadow-sm shadow-emerald-500/30 group-hover:scale-105 transition-transform">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div>
                <div className="font-semibold text-xs leading-none">WhatsApp Chat</div>
                <div className="text-[10px] text-gray-500 mt-0.5">+91 79733 40793</div>
              </div>
            </a>

            <button
              onClick={() => scrollToSection("inquiry")}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-amber-50 text-gray-800 hover:text-amber-800 transition-colors text-sm font-medium text-left group"
            >
              <div className="w-8 h-8 rounded-lg bg-[var(--accent)] text-white flex items-center justify-center shadow-sm shadow-amber-500/30 group-hover:scale-105 transition-transform">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <div className="font-semibold text-xs leading-none">Book Consultation</div>
                <div className="text-[10px] text-gray-500 mt-0.5">Free in-home visit</div>
              </div>
            </button>

            <button
              onClick={() => scrollToSection("design")}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-amber-50 text-gray-800 hover:text-amber-800 transition-colors text-sm font-medium text-left group"
            >
              <div className="w-8 h-8 rounded-lg bg-stone-900 text-amber-300 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                <Sparkles className="w-4 h-4 text-amber-400" />
              </div>
              <div className="flex-1">
                <div className="font-semibold text-xs leading-none flex items-center justify-between">
                  <span>AI Room Studio</span>
                  <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-amber-500/20 text-amber-800 border border-amber-500/30">
                    Soon
                  </span>
                </div>
                <div className="text-[10px] text-gray-500 mt-0.5">3D visualizer preview</div>
              </div>
            </button>

            <a
              href="tel:+919814275529"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-neutral-100 text-gray-800 transition-colors text-sm font-medium group"
            >
              <div className="w-8 h-8 rounded-lg bg-[var(--charcoal)] text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <div className="font-semibold text-xs leading-none">Call Workshop</div>
                <div className="text-[10px] text-gray-500 mt-0.5">+91 98142 75529</div>
              </div>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-2">
        {/* Scroll To Top with Progress Ring */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={scrollToTop}
              className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200 text-neutral-700 hover:text-[var(--wood)] shadow-lg flex items-center justify-center relative hover:scale-105 transition-all group"
              aria-label="Scroll to top"
            >
              <svg className="w-12 h-12 absolute inset-0 -rotate-90 pointer-events-none">
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-neutral-100"
                />
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.5"
                  strokeDasharray={125.6}
                  strokeDashoffset={125.6 - (125.6 * scrollProgress) / 100}
                  strokeLinecap="round"
                />
              </svg>
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Main Floating Action Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className="relative h-12 px-4 rounded-full bg-gradient-to-r from-[var(--charcoal)] via-[#2b1e16] to-[var(--charcoal)] text-white shadow-xl shadow-black/20 flex items-center gap-2.5 border border-amber-500/20 font-medium text-sm overflow-hidden"
          aria-label="Toggle Quick Menu"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400/10 to-transparent animate-shimmer" />
          {isOpen ? (
            <>
              <X className="w-4 h-4 text-amber-400" />
              <span>Close</span>
            </>
          ) : (
            <>
              <div className="relative">
                <MessageCircle className="w-4 h-4 text-amber-400" />
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <span className="hidden sm:inline font-display">Talk to Craftsman</span>
              <span className="sm:hidden font-display">Connect</span>
            </>
          )}
        </motion.button>
      </div>
    </div>
  )
}

export default FloatingActionWidget
