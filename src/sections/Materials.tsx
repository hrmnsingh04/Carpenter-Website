import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, ShieldCheck, Check, Layers, Sliders, Info, Eye, Droplets, Hammer, Award } from "lucide-react"
import { ScrollFadeIn } from "../components/common/ScrollFadeIn"

interface TimberSpec {
  id: string
  name: string
  scientific: string
  origin: string
  color: string
  accentColor: string
  img: string
  hardness: string // Janka rating
  hardnessPct: number
  moistureResistance: number // 1-5
  durability: string
  grainType: string
  bestFor: string[]
  description: string
  finishes: {
    matte: { name: "Ultra-Matte PU", desc: "Velvety non-reflective coat preserving natural touch" },
    satin: { name: "Satin Hardwax Oil", desc: "Warm subtle sheen enhancing deep grain contrast" },
    gloss: { name: "High-Gloss Mirror Polish", desc: "Reflective luxury finish for statement pieces" },
  }
}

const TIMBERS: TimberSpec[] = [
  {
    id: "teak",
    name: "Solid Burma Teak",
    scientific: "Tectona grandis",
    origin: "Sustainable Plantations / Certified Old-Growth",
    color: "#b0733c",
    accentColor: "amber",
    img: "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1000&q=80",
    hardness: "1,155 lbf (Janka Scale)",
    hardnessPct: 82,
    moistureResistance: 5,
    durability: "50+ Years (Natural Oils Resist Termites)",
    grainType: "Straight to wavy, golden-honey with dark streaks",
    bestFor: ["Luxury TV Consoles", "Dining Tables", "Bathroom Vanities", "Outdoor Decks"],
    description: "The gold standard of luxury woodwork. Rich in natural silica and essential oils, making it virtually immune to warping, termites, and humidity changes.",
    finishes: {
      matte: { name: "Ultra-Matte PU", desc: "Velvety non-reflective coat preserving natural touch" },
      satin: { name: "Satin Hardwax Oil", desc: "Warm subtle sheen enhancing deep grain contrast" },
      gloss: { name: "High-Gloss Mirror Polish", desc: "Reflective luxury finish for statement pieces" },
    },
  },
  {
    id: "walnut",
    name: "American Black Walnut",
    scientific: "Juglans nigra",
    origin: "North American Sustained Forests",
    color: "#4a3328",
    accentColor: "stone",
    img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80",
    hardness: "1,010 lbf (Janka Scale)",
    hardnessPct: 75,
    moistureResistance: 4,
    durability: "40+ Years (Dense Hardwood)",
    grainType: "Dramatic swirling, deep mocha with purplish undertones",
    bestFor: ["Executive Desks", "Fluted Wall Paneling", "Modular Island Fronts", "Bed Frames"],
    description: "Celebrated worldwide by master architects for its mesmerizing dark chocolate tones and exquisite grain figure that ages into a rich caramel patina.",
    finishes: {
      matte: { name: "Ultra-Matte PU", desc: "Velvety non-reflective coat preserving natural touch" },
      satin: { name: "Satin Hardwax Oil", desc: "Warm subtle sheen enhancing deep grain contrast" },
      gloss: { name: "High-Gloss Mirror Polish", desc: "Reflective luxury finish for statement pieces" },
    },
  },
  {
    id: "oak",
    name: "European White Oak",
    scientific: "Quercus robur",
    origin: "European Forestry Certified",
    color: "#c2a382",
    accentColor: "yellow",
    img: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1000&q=80",
    hardness: "1,360 lbf (Janka Scale)",
    hardnessPct: 90,
    moistureResistance: 4,
    durability: "60+ Years (Extreme Wear Resistance)",
    grainType: "Prominent rays, architectural straight lines",
    bestFor: ["Japandi Wardrobes", "High-Traffic Flooring", "Minimalist Kitchens", "Bookshelves"],
    description: "Renowned for structural rigidity and neutral warm tones. Ideal for Japandi, Scandinavian, and contemporary architectural interior schemes.",
    finishes: {
      matte: { name: "Ultra-Matte PU", desc: "Velvety non-reflective coat preserving natural touch" },
      satin: { name: "Satin Hardwax Oil", desc: "Warm subtle sheen enhancing deep grain contrast" },
      gloss: { name: "High-Gloss Mirror Polish", desc: "Reflective luxury finish for statement pieces" },
    },
  },
  {
    id: "rosewood",
    name: "Indian Rosewood (Sheesham)",
    scientific: "Dalbergia sissoo",
    origin: "Northern & Central India",
    color: "#5c2e1f",
    accentColor: "rose",
    img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80",
    hardness: "1,780 lbf (Janka Scale)",
    hardnessPct: 95,
    moistureResistance: 4,
    durability: "70+ Years (Heavy Solid Timber)",
    grainType: "Interlocked grain with high-contrast golden & chestnut rings",
    bestFor: ["Live-Edge Dining", "Artisan Coffee Tables", "Statement Accent Consoles"],
    description: "Incredibly dense, heavyweight artisan timber capable of taking a mirror-like natural oil polish. Features dramatic rustic heartwood patterns.",
    finishes: {
      matte: { name: "Ultra-Matte PU", desc: "Velvety non-reflective coat preserving natural touch" },
      satin: { name: "Satin Hardwax Oil", desc: "Warm subtle sheen enhancing deep grain contrast" },
      gloss: { name: "High-Gloss Mirror Polish", desc: "Reflective luxury finish for statement pieces" },
    },
  },
]

export const Materials: React.FC = () => {
  const [activeTimberId, setActiveTimberId] = useState("teak")
  const [activeSheen, setActiveSheen] = useState<"matte" | "satin" | "gloss">("satin")

  const currentTimber = TIMBERS.find((t) => t.id === activeTimberId) || TIMBERS[0]

  return (
    <section id="materials" className="py-24 bg-[#faf8f5] text-stone-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <ScrollFadeIn direction="up" distance={25} className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-900/5 border border-amber-900/15 text-amber-900 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Material Science & Timber Laboratory</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-stone-900 mb-4">
            Certified Hardwoods & <span className="text-amber-700">Artisan Finishes</span>
          </h2>
          <p className="text-stone-600 text-base md:text-lg">
            We exclusively work with legally certified, kiln-dried seasoned hardwoods (moisture content below 10%) engineered to last multiple generations.
          </p>
        </ScrollFadeIn>

        {/* Timber Species Interactive Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10 max-w-4xl mx-auto">
          {TIMBERS.map((timber) => {
            const isSelected = timber.id === activeTimberId
            return (
              <button
                key={timber.id}
                onClick={() => setActiveTimberId(timber.id)}
                className={`p-4 rounded-2xl border transition-all text-left relative overflow-hidden ${
                  isSelected
                    ? "bg-white border-amber-600 shadow-xl shadow-amber-900/10 ring-2 ring-amber-600/20"
                    : "bg-white/60 border-stone-200 hover:border-stone-300 hover:bg-white"
                }`}
              >
                <div
                  className="w-3 h-3 rounded-full mb-2"
                  style={{ backgroundColor: timber.color }}
                />
                <div className="font-bold text-sm text-stone-900">{timber.name}</div>
                <div className="text-[11px] text-stone-500 italic mt-0.5">{timber.scientific}</div>
              </button>
            )
          })}
        </div>

        {/* Interactive Lab Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTimber.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl border border-stone-200/80 shadow-2xl p-6 lg:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Visual & Sheen Selector (6 cols) */}
              <div className="lg:col-span-6 space-y-6">
                <div className="relative aspect-[16/11] rounded-2xl overflow-hidden shadow-inner bg-stone-900 group">
                  <img
                    src={currentTimber.img}
                    alt={currentTimber.name}
                    className={`w-full h-full object-cover transition-all duration-500 ${
                      activeSheen === "matte"
                        ? "contrast-95 brightness-95"
                        : activeSheen === "satin"
                        ? "contrast-105 brightness-105"
                        : "contrast-115 brightness-110"
                    }`}
                  />

                  {/* Surface Sheen Reflection Simulator */}
                  <div
                    className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
                      activeSheen === "matte"
                        ? "opacity-0"
                        : activeSheen === "satin"
                        ? "opacity-20 bg-gradient-to-tr from-transparent via-white/30 to-transparent"
                        : "opacity-40 bg-gradient-to-tr from-transparent via-white/70 to-transparent"
                    }`}
                  />

                  {/* Top Live Badge */}
                  <div className="absolute top-4 left-4 bg-stone-900/85 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-white/10">
                    Live Texture View: {currentTimber.name}
                  </div>

                  <div className="absolute bottom-4 right-4 bg-amber-500 text-stone-950 text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                    {currentTimber.finishes[activeSheen].name}
                  </div>
                </div>

                {/* Interactive Sheen Selector */}
                <div>
                  <div className="text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2.5 flex items-center justify-between">
                    <span>Interactive Sheen & Protective Coat:</span>
                    <span className="text-amber-800 text-[11px] font-bold">
                      {currentTimber.finishes[activeSheen].name}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { id: "matte", label: "Ultra-Matte", tag: "Natural Touch" },
                      { id: "satin", label: "Satin Oil", tag: "Warm Glow" },
                      { id: "gloss", label: "Mirror Gloss", tag: "Reflective" },
                    ].map((sh) => (
                      <button
                        key={sh.id}
                        onClick={() => setActiveSheen(sh.id as "matte" | "satin" | "gloss")}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          activeSheen === sh.id
                            ? "bg-amber-50 border-amber-600 text-amber-900 font-bold shadow-sm"
                            : "bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100"
                        }`}
                      >
                        <div className="text-xs">{sh.label}</div>
                        <div className="text-[10px] text-stone-400 font-normal">{sh.tag}</div>
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-stone-500 mt-2 italic">
                    {currentTimber.finishes[activeSheen].desc}
                  </p>
                </div>
              </div>

              {/* Right Technical Specs & Recommended Applications (6 cols) */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 uppercase tracking-wider mb-1">
                    <Award className="w-4 h-4" />
                    <span>Origin: {currentTimber.origin}</span>
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-bold font-display text-stone-900 mb-3">
                    {currentTimber.name}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed mb-6">
                    {currentTimber.description}
                  </p>
                </div>

                {/* Metrics Breakdown */}
                <div className="space-y-4 bg-[#fbfaf8] border border-stone-200/80 rounded-2xl p-5">
                  {/* Hardness */}
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-stone-800 mb-1.5">
                      <span className="flex items-center gap-1.5">
                        <Hammer className="w-3.5 h-3.5 text-amber-700" />
                        Hardness & Dent Resistance:
                      </span>
                      <span>{currentTimber.hardness}</span>
                    </div>
                    <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-amber-600 h-full rounded-full"
                        style={{ width: `${currentTimber.hardnessPct}%` }}
                      />
                    </div>
                  </div>

                  {/* Moisture Resistance */}
                  <div className="flex items-center justify-between text-xs pt-1 border-t border-stone-200/60">
                    <span className="flex items-center gap-1.5 text-stone-700 font-semibold">
                      <Droplets className="w-3.5 h-3.5 text-blue-600" />
                      Moisture & Humidity Tolerance:
                    </span>
                    <div className="flex items-center gap-1 text-blue-600 font-bold">
                      {"★".repeat(currentTimber.moistureResistance)}
                      {"☆".repeat(5 - currentTimber.moistureResistance)}
                      <span className="text-stone-500 text-[11px] ml-1">({currentTimber.moistureResistance}/5)</span>
                    </div>
                  </div>

                  {/* Durability Lifespan */}
                  <div className="flex items-center justify-between text-xs pt-1 border-t border-stone-200/60">
                    <span className="flex items-center gap-1.5 text-stone-700 font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      Expected Lifespan:
                    </span>
                    <span className="font-bold text-stone-900">{currentTimber.durability}</span>
                  </div>
                </div>

                {/* Best Suited For Tags */}
                <div>
                  <div className="text-xs font-bold text-stone-800 uppercase tracking-wider mb-2.5">
                    Recommended Applications:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {currentTimber.bestFor.map((item, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 rounded-lg bg-amber-900/5 text-amber-900 border border-amber-900/10 text-xs font-medium"
                      >
                        ✓ {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA Action */}
                <div className="pt-2">
                  <a
                    href="#estimate"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-amber-300 font-bold text-xs shadow-md transition-all hover:scale-105"
                  >
                    <span>Calculate Cost with {currentTimber.name}</span>
                    <span>→</span>
                  </a>
                </div>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  )
}

export default Materials
