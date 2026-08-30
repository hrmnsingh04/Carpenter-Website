import React, { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sliders, Sparkles } from "lucide-react"

interface TransformationProject {
  id: string
  title: string
  category: string
  location: string
  timber: string
  hardware: string
  finish: string
  completionDays: number
  beforeImg: string
  afterImg: string
  beforeDesc: string
  afterDesc: string
  features: string[]
}

const PROJECTS: TransformationProject[] = [
  {
    id: "tv-unit",
    title: "Minimalist Fluted Teak & Quartz Media Console",
    category: "Living Room",
    location: "Penthouse, Bandra West",
    timber: "Solid Burma Teak & High-Density MR Grade Core",
    hardware: "Blum Tip-On Push Concealed Slides",
    finish: "7-Layer Matte PU with Natural Wood Oil",
    completionDays: 14,
    beforeImg: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=80",
    afterImg: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
    beforeDesc: "Empty concrete wall with exposed conduit wiring and uneven flooring.",
    afterDesc: "Seamless acoustic fluted paneling, floating LED cantilever console, and concealed cable management.",
    features: ["Zero-gap mitred joinery", "Concealed ambient warm LED channels", "Subwoofer acoustic integration"],
  },
  {
    id: "kitchen",
    title: "Bespoke Walnut & Matte Graphite Modular Kitchen",
    category: "Kitchen & Dining",
    location: "Sea-facing Villa, Worli",
    timber: "American Black Walnut Veneer & Waterproof BWP Ply",
    hardware: "Hettich Sensys Soft-Close & Aventos Lift Systems",
    finish: "Anti-Fingerprint Nano-Matte + Polyurethane",
    completionDays: 21,
    beforeImg: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=1400&q=80",
    afterImg: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&q=80",
    beforeDesc: "Bare brick structural shell during civil remodeling.",
    afterDesc: "Dual-tone modular kitchen with waterfall quartz island, pantry pullouts, and integrated appliances.",
    features: ["45-degree bevel handles", "100% moisture & termite proof", "Spice carousel & tandem drawers"],
  },
  {
    id: "wardrobe",
    title: "Floor-to-Ceiling Fluted Glass & Oak Walk-in Suite",
    category: "Wardrobes & Dressing",
    location: "Luxury Apartment, Juhu",
    timber: "European White Oak & Fluted Toughened Glass",
    hardware: "Hafele Synchronized Sliding Track",
    finish: "Ultra-Matte German Hardwax Oil",
    completionDays: 18,
    beforeImg: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
    afterImg: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80",
    beforeDesc: "Unfinished alcove space with irregular ceiling heights.",
    afterDesc: "Custom built-in wardrobe with automated motion sensor jewelry trays, valet rods, and backlit shelving.",
    features: ["Velvet lined accessory trays", "Integrated dehumidifier vents", "Edge-lit tinted bronze glass"],
  },
  {
    id: "study",
    title: "Executive Floating Desk & Architectural Bookcase",
    category: "Home Office",
    location: "Bungalow, Pune",
    timber: "Live Edge Indian Rosewood (Sheesham) & Black Steel",
    hardware: "Custom concealed steel bracket structure",
    finish: "Hand-rubbed Tung Oil Finish",
    completionDays: 10,
    beforeImg: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=80",
    afterImg: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=80",
    beforeDesc: "Blank study corner with awkward pillar placement.",
    afterDesc: "Harmonious custom bookstack with integrated wireless charging desk and hidden wire routing.",
    features: ["Live edge grain alignment", "Embedded Qi-wireless charger", "Concealed server & UPS drawer"],
  },
]

export const BeforeAfter: React.FC = () => {
  const [selectedProjectId, setSelectedProjectId] = useState("tv-unit")
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const activeProject = PROJECTS.find((p) => p.id === selectedProjectId) || PROJECTS[0]

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPosition(percentage)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX)
    }
  }

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false)
    window.addEventListener("mouseup", handleMouseUp)
    return () => window.removeEventListener("mouseup", handleMouseUp)
  }, [])

  return (
    <section id="transformations" className="py-24 bg-stone-900 text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.16, 0.08] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-1/4 w-96 h-96 bg-[var(--wood)]/10 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.06, 0.14, 0.06] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-0 left-10 w-96 h-96 bg-[var(--accent)]/10 rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Transformations</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-white mb-4">
            From Raw Timber & Bare Walls to <span className="text-amber-400">Pure Mastery</span>
          </h2>
          <p className="text-stone-300 text-base md:text-lg">
            Drag the interactive slider to reveal how our master carpenters transform empty structural shells into timeless, bespoke living environments.
          </p>
        </motion.div>

        {/* Project Selector Pills with Animated Indicator */}
        <div className="flex items-center justify-center gap-2 md:gap-3 flex-wrap mb-10">
          {PROJECTS.map((p) => {
            const isSelected = p.id === selectedProjectId
            return (
              <motion.button
                key={p.id}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setSelectedProjectId(p.id)
                  setSliderPosition(50)
                }}
                className={`relative px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                  isSelected
                    ? "bg-amber-500 text-stone-950 font-bold shadow-lg shadow-amber-500/25 scale-105"
                    : "bg-stone-800/80 hover:bg-stone-800 text-stone-300 border border-stone-700/60"
                }`}
              >
                <span>{p.title.split(" ")[0]}</span>
                <span className="opacity-60 text-xs">({p.category})</span>
              </motion.button>
            )
          })}
        </div>

        {/* Main Interactive Comparison Stage (Full-Width Slider) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <div
            ref={containerRef}
            onMouseDown={() => setIsDragging(true)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            className="relative aspect-[16/10] sm:aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl border border-stone-700/70 select-none cursor-ew-resize group bg-stone-950"
          >
            {/* AFTER IMAGE (Underneath, Full Width) */}
            <img
              src={activeProject.afterImg}
              alt={`${activeProject.title} Finished`}
              className="absolute inset-0 w-full h-full object-cover"
              draggable={false}
            />
            <div className="absolute top-4 right-4 z-20 bg-stone-900/85 backdrop-blur-md border border-amber-500/40 text-amber-300 text-xs sm:text-sm font-semibold px-3.5 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>AFTER: Handcrafted Finished Space</span>
            </div>

            {/* BEFORE IMAGE (Clipped on Top) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <img
                src={activeProject.beforeImg}
                alt={`${activeProject.title} Before`}
                className="absolute inset-0 w-full h-full object-cover filter contrast-105 brightness-95"
                draggable={false}
              />
              <div className="absolute top-4 left-4 z-20 bg-stone-900/85 backdrop-blur-md border border-stone-600 text-stone-300 text-xs sm:text-sm font-semibold px-3.5 py-1.5 rounded-full shadow-lg">
                BEFORE: Raw Civil Shell
              </div>
            </div>

            {/* SLIDER LINE & DRAG HANDLE */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-amber-200 via-amber-400 to-amber-500 z-30 shadow-[0_0_15px_rgba(251,191,36,0.6)]"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-amber-400 text-stone-950 shadow-2xl flex items-center justify-center border-4 border-stone-900 transition-transform group-hover:scale-110">
                <Sliders className="w-5 h-5 rotate-90" />
              </div>
            </div>

            {/* Bottom Quick Instruction Hint */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 bg-stone-950/75 backdrop-blur-md text-stone-300 text-xs sm:text-sm px-4 py-1.5 rounded-full border border-stone-700/50 pointer-events-none flex items-center gap-2 shadow-lg">
              <span>◀ Drag slider left or right to inspect transformation ▶</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default BeforeAfter
