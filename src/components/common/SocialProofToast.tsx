import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, MapPin, CheckCircle2, X } from "lucide-react"

interface NotificationItem {
  id: number
  title: string
  location: string
  action: string
  timeAgo: string
  avatar: string
}

const NOTIFICATIONS: NotificationItem[] = [
  {
    id: 1,
    title: "Bespoke Walnut TV Console",
    location: "Bandra West, Mumbai",
    action: "Design approved & production started",
    timeAgo: "3 mins ago",
    avatar: "🪵",
  },
  {
    id: 2,
    title: "Rajesh & Priya K.",
    location: "Juhu, Mumbai",
    action: "Booked in-home 3D site measurement",
    timeAgo: "7 mins ago",
    avatar: "📐",
  },
  {
    id: 3,
    title: "Modular Teak Kitchen Fitout",
    location: "Worli, Mumbai",
    action: "Handover completed & installed",
    timeAgo: "14 mins ago",
    avatar: "✨",
  },
  {
    id: 4,
    title: "Aarav Mehta",
    location: "Powai, Mumbai",
    action: "Generated AI Japandi living room concept",
    timeAgo: "18 mins ago",
    avatar: "🤖",
  },
  {
    id: 5,
    title: "Fluted White Oak Wardrobe",
    location: "Koregaon Park, Pune",
    action: "Final finish lacquer applied",
    timeAgo: "26 mins ago",
    avatar: "🪚",
  },
]

export const SocialProofToast: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)

  useEffect(() => {
    if (isDismissed) return

    // Initial show after 3.5 seconds
    const initialTimer = setTimeout(() => {
      setIsVisible(true)
    }, 3500)

    return () => clearTimeout(initialTimer)
  }, [isDismissed])

  useEffect(() => {
    if (isDismissed) return

    const interval = setInterval(() => {
      setIsVisible(false)
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % NOTIFICATIONS.length)
        setIsVisible(true)
      }, 800)
    }, 8500)

    return () => clearInterval(interval)
  }, [isDismissed])

  if (isDismissed) return null

  const current = NOTIFICATIONS[currentIndex]

  return (
    <div className="fixed bottom-6 left-6 z-40 max-w-sm pointer-events-none sm:block hidden">
      <AnimatePresence mode="wait">
        {isVisible && (
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto bg-white/95 backdrop-blur-md border border-[var(--wood)]/20 shadow-xl shadow-black/5 rounded-2xl p-3.5 pr-8 relative flex items-center gap-3.5"
          >
            <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-xl shrink-0">
              {current.avatar}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 text-xs text-amber-800 font-semibold mb-0.5">
                <span className="truncate">{current.title}</span>
                <span className="w-1 h-1 rounded-full bg-amber-400" />
                <span className="text-[11px] text-[var(--muted)] font-normal shrink-0">{current.timeAgo}</span>
              </div>
              <p className="text-xs text-[var(--charcoal)] font-medium truncate">{current.action}</p>
              <div className="flex items-center gap-1 text-[11px] text-[var(--muted)] mt-0.5">
                <MapPin className="w-3 h-3 text-[var(--wood)]" />
                <span className="truncate">{current.location}</span>
              </div>
            </div>

            <button
              onClick={() => setIsDismissed(true)}
              className="absolute top-2.5 right-2 text-gray-400 hover:text-gray-600 transition-colors p-1"
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default SocialProofToast
