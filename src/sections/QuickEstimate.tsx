import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Calculator, Sparkles, MessageCircle, Clock, ShieldCheck, Check, ArrowRight, Layers } from "lucide-react"
import { ScrollFadeIn } from "../components/common/ScrollFadeIn"

interface ProjectTypeConfig {
  id: string
  name: string
  baseSqFtRate: number // INR per sqft
  icon: string
  defaultWidth: number
  defaultHeight: number
  desc: string
}

const PROJECT_TYPES: ProjectTypeConfig[] = [
  {
    id: "tv-unit",
    name: "Floating TV & Media Console",
    baseSqFtRate: 1450,
    icon: "📺",
    defaultWidth: 7, // feet
    defaultHeight: 5, // feet
    desc: "Acoustic fluting, LED channels, hidden cable ducts",
  },
  {
    id: "wardrobe",
    name: "Full-Height Custom Wardrobe",
    baseSqFtRate: 1650,
    icon: "🚪",
    defaultWidth: 8,
    defaultHeight: 9,
    desc: "Sensor lights, velvet accessory trays, valet pullouts",
  },
  {
    id: "kitchen",
    name: "Modular Island / Pantry Kitchen",
    baseSqFtRate: 2100,
    icon: "🍳",
    defaultWidth: 10,
    defaultHeight: 8,
    desc: "100% waterproof BWP marine ply with quartz counter prep",
  },
  {
    id: "study",
    name: "Executive Live-Edge Study Desk",
    baseSqFtRate: 1550,
    icon: "💼",
    defaultWidth: 6,
    defaultHeight: 4,
    desc: "Concealed wire raceway, integrated wireless pad, bookcase",
  },
  {
    id: "bed",
    name: "Artisan Bed with Fluted Headboard",
    baseSqFtRate: 1350,
    icon: "🛏️",
    defaultWidth: 6.5,
    defaultHeight: 6,
    desc: "Hydraulic storage frame with solid wood perimeter",
  },
]

const TIMBER_MULTIPLIERS = [
  { id: "ply-veneer", name: "HDHMR + Natural Wood Veneer", mult: 1.0, tag: "Popular Choice" },
  { id: "oak", name: "European White Oak Solid / Veneer", mult: 1.25, tag: "Architectural" },
  { id: "teak", name: "Solid Burma Teakwood", mult: 1.5, tag: "Heritage Grade" },
  { id: "walnut", name: "American Black Walnut", mult: 1.6, tag: "Ultra Luxury" },
]

const HARDWARE_TIERS = [
  { id: "standard", name: "Commercial Soft-Close", mult: 1.0, desc: "Smooth hydraulic dampeners (3-Yr Warranty)" },
  { id: "blum", name: "German Blum / Hettich Sensys", mult: 1.15, desc: "Lifetime smooth gliding & 10-Yr Warranty" },
  { id: "smart", name: "Servo-Drive & Smart Touch-to-Open", mult: 1.3, desc: "Motorized electronic opening & sensor lighting" },
]

export const QuickEstimate: React.FC = () => {
  const [selectedType, setSelectedType] = useState<ProjectTypeConfig>(PROJECT_TYPES[0])
  const [widthFeet, setWidthFeet] = useState(7)
  const [heightFeet, setHeightFeet] = useState(5)
  const [selectedTimber, setSelectedTimber] = useState(TIMBER_MULTIPLIERS[0])
  const [selectedHardware, setSelectedHardware] = useState(HARDWARE_TIERS[1])

  // Calculation formulas
  const areaSqFt = widthFeet * heightFeet
  const baseCost = areaSqFt * selectedType.baseSqFtRate
  const timberAdjusted = baseCost * selectedTimber.mult
  const totalCost = Math.round((timberAdjusted * selectedHardware.mult) / 100) * 100

  // Cost breakdown
  const timberCost = Math.round(totalCost * 0.48)
  const hardwareCost = Math.round(totalCost * 0.22)
  const craftsmanshipLabor = Math.round(totalCost * 0.20)
  const finishLacquering = totalCost - timberCost - hardwareCost - craftsmanshipLabor

  const estimatedDays = Math.max(8, Math.round(areaSqFt * 0.35 + (selectedTimber.id === "teak" ? 4 : 2)))

  const whatsappMessage = encodeURIComponent(
    `Hi Craft & Grain! I used your online estimator for a ${selectedType.name} (${widthFeet}ft x ${heightFeet}ft = ${areaSqFt} sq.ft) using ${selectedTimber.name} with ${selectedHardware.name}. Estimated quote is ~₹${totalCost.toLocaleString("en-IN")}. I'd like to book an in-home measurement!`
  )

  return (
    <section id="estimate" className="py-24 bg-[#1b1714] text-white relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-amber-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-stone-700/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <ScrollFadeIn direction="up" distance={25} className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive Cost & Timeline Calculator</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-white mb-4">
            Transparent Pricing. <span className="text-amber-400">Zero Guesswork.</span>
          </h2>
          <p className="text-stone-300 text-base md:text-lg">
            Configure your custom woodwork dimensions, timber species, and hardware tier to see real-time cost estimates and workshop turnaround schedules.
          </p>
        </ScrollFadeIn>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column (7 Cols) */}
          <div className="lg:col-span-7 space-y-7 bg-stone-900/80 border border-stone-800 rounded-3xl p-6 sm:p-8 backdrop-blur-md">
            
            {/* 1. Project Type Selector */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-amber-400 mb-3">
                1. Select Furniture or Project Category:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {PROJECT_TYPES.map((pt) => {
                  const isSelected = selectedType.id === pt.id
                  return (
                    <button
                      key={pt.id}
                      onClick={() => {
                        setSelectedType(pt)
                        setWidthFeet(pt.defaultWidth)
                        setHeightFeet(pt.defaultHeight)
                      }}
                      className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                        isSelected
                          ? "bg-amber-500/15 border-amber-500 text-amber-300 shadow-md ring-1 ring-amber-500/40"
                          : "bg-stone-950/60 border-stone-800 text-stone-400 hover:border-stone-700 hover:text-stone-200"
                      }`}
                    >
                      <div className="text-xl mb-1">{pt.icon}</div>
                      <div className="text-xs font-bold text-white line-clamp-1">{pt.name}</div>
                      <div className="text-[10px] text-stone-500 mt-1 font-mono">₹{pt.baseSqFtRate}/sq.ft</div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* 2. Interactive Dimension Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-stone-950/70 p-5 rounded-2xl border border-stone-800/80">
              {/* Width Slider */}
              <div>
                <div className="flex justify-between items-center text-xs font-semibold mb-2">
                  <span className="text-stone-300">Width / Span:</span>
                  <span className="text-amber-400 font-mono text-sm">{widthFeet} Feet ({Math.round(widthFeet * 30.48)} cm)</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="20"
                  step="0.5"
                  value={widthFeet}
                  onChange={(e) => setWidthFeet(parseFloat(e.target.value))}
                  className="w-full h-2 rounded-lg bg-stone-800 accent-amber-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-stone-500 mt-1">
                  <span>Compact (3ft)</span>
                  <span>Grand (20ft)</span>
                </div>
              </div>

              {/* Height Slider */}
              <div>
                <div className="flex justify-between items-center text-xs font-semibold mb-2">
                  <span className="text-stone-300">Height / Clearance:</span>
                  <span className="text-amber-400 font-mono text-sm">{heightFeet} Feet ({Math.round(heightFeet * 30.48)} cm)</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="12"
                  step="0.5"
                  value={heightFeet}
                  onChange={(e) => setHeightFeet(parseFloat(e.target.value))}
                  className="w-full h-2 rounded-lg bg-stone-800 accent-amber-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-stone-500 mt-1">
                  <span>Low (2ft)</span>
                  <span>Floor-to-Ceiling (12ft)</span>
                </div>
              </div>
            </div>

            {/* 3. Timber Core Selection */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-amber-400 mb-3">
                2. Timber Core & Surface Specification:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {TIMBER_MULTIPLIERS.map((tm) => {
                  const isSelected = selectedTimber.id === tm.id
                  return (
                    <button
                      key={tm.id}
                      onClick={() => setSelectedTimber(tm)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        isSelected
                          ? "bg-amber-500/15 border-amber-500 text-amber-300"
                          : "bg-stone-950/60 border-stone-800 text-stone-400 hover:border-stone-700"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white">{tm.name}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-stone-800 text-amber-300 font-medium">
                          {tm.tag}
                        </span>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* 4. Hardware Tier */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-amber-400 mb-3">
                3. Hardware & Mechanism Tier:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {HARDWARE_TIERS.map((hw) => {
                  const isSelected = selectedHardware.id === hw.id
                  return (
                    <button
                      key={hw.id}
                      onClick={() => setSelectedHardware(hw)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        isSelected
                          ? "bg-amber-500/15 border-amber-500 text-amber-300"
                          : "bg-stone-950/60 border-stone-800 text-stone-400 hover:border-stone-700"
                      }`}
                    >
                      <div className="text-xs font-bold text-white mb-1">{hw.name}</div>
                      <div className="text-[10px] text-stone-400 leading-tight">{hw.desc}</div>
                    </button>
                  )
                })}
              </div>
            </div>

          </div>

          {/* Real-time Calculation Summary Card (5 Cols) */}
          <div className="lg:col-span-5 bg-gradient-to-b from-stone-900 to-stone-950 border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl relative sticky top-28">
            <div className="absolute top-0 right-8 -translate-y-1/2 bg-amber-500 text-stone-950 text-[11px] font-extrabold uppercase px-3 py-1 rounded-full shadow-lg">
              Live Real-Time Estimate
            </div>

            <div className="space-y-6">
              <div>
                <div className="text-xs text-stone-400 uppercase tracking-wider">Estimated Project Budget</div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={totalCost}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="text-4xl sm:text-5xl font-bold font-display text-white mt-1 text-amber-400"
                  >
                    ₹{totalCost.toLocaleString("en-IN")}
                  </motion.div>
                </AnimatePresence>
                <div className="text-xs text-stone-400 mt-1">
                  Inclusive of seasoned timber, hardware, joinery, 7-layer PU finish & on-site fitout.
                </div>
              </div>

              {/* Quick Specs Snapshot */}
              <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-stone-950 border border-stone-800 text-xs">
                <div>
                  <span className="text-stone-500 block">Total Surface Area:</span>
                  <span className="font-bold text-white">{areaSqFt} Sq. Ft.</span>
                </div>
                <div>
                  <span className="text-stone-500 block">Est. Completion:</span>
                  <span className="font-bold text-amber-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    ~{estimatedDays} Working Days
                  </span>
                </div>
              </div>

              {/* Transparent Cost Breakdown */}
              <div className="space-y-2.5 text-xs border-y border-stone-800 py-4">
                <div className="font-semibold text-stone-300 mb-2">Transparent Cost Breakdown:</div>
                <div className="flex justify-between text-stone-400">
                  <span>🪵 Timber & Core Wood:</span>
                  <span className="text-stone-200 font-mono">₹{timberCost.toLocaleString("en-IN")} (48%)</span>
                </div>
                <div className="flex justify-between text-stone-400">
                  <span>⚙️ Precision Hardware ({selectedHardware.name.split(" ")[0]}):</span>
                  <span className="text-stone-200 font-mono">₹{hardwareCost.toLocaleString("en-IN")} (22%)</span>
                </div>
                <div className="flex justify-between text-stone-400">
                  <span>🪚 Master Joinery & Hand-Crafting:</span>
                  <span className="text-stone-200 font-mono">₹{craftsmanshipLabor.toLocaleString("en-IN")} (20%)</span>
                </div>
                <div className="flex justify-between text-stone-400">
                  <span>✨ 7-Layer PU / Hardwax Lacquering:</span>
                  <span className="text-stone-200 font-mono">₹{finishLacquering.toLocaleString("en-IN")} (10%)</span>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3 pt-2">
                <a
                  href={`https://wa.me/919876543210?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 transition-all hover:scale-[1.02]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Estimate to WhatsApp</span>
                </a>

                <a
                  href="#inquiry"
                  className="w-full py-3 px-4 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-semibold text-xs flex items-center justify-center gap-2 transition-colors text-center"
                >
                  <span>Book In-Home 3D Laser Measurement</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-stone-400 justify-center">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>10-Year Comprehensive Warranty Included</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default QuickEstimate
