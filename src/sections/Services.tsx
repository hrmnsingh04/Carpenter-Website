import React, { useState } from "react"
import { motion } from "framer-motion"
import { Sparkles, ArrowRight, Check, Hammer, Layers, ShieldCheck, Flame } from "lucide-react"
import { ScrollFadeIn } from "../components/common/ScrollFadeIn"

export interface ServiceItem {
  id: string
  title: string
  subtitle: string
  category: string
  description: string
  image: string
  popular?: boolean
  features: string[]
  timberOptions: string
  hardwareTier: string
}

const SERVICES: ServiceItem[] = [
  {
    id: "tv-units",
    title: "Acoustic Fluted TV & Media Consoles",
    subtitle: "Living Room Feature Walls",
    category: "Living Space",
    popular: true,
    description: "Concealed wire raceways, floating cantilever consoles, acoustic fluted timber backing, and indirect warm 3000K LED integration.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    features: ["Zero-sag steel brackets", "Integrated soundbar alcove", "Push-to-open flush drawers"],
    timberOptions: "Burma Teak / American Walnut",
    hardwareTier: "Blum Tip-On Push Mechanism",
  },
  {
    id: "kitchens",
    title: "Waterproof Bespoke Modular Kitchens",
    subtitle: "End-to-End Culinary Engineering",
    category: "Kitchen & Dining",
    popular: true,
    description: "100% boiling waterproof Marine ply cores, anti-fingerprint nano-matte acrylics, quartz waterfall counters, and tandem pullout pantry towers.",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80",
    features: ["100% moisture & termite proof", "Anti-fingerprint nano surfaces", "Hydraulic lift-up wall cabinets"],
    timberOptions: "BWP 710 Marine Ply / Solid Teak",
    hardwareTier: "Hettich Sensys 110° Soft-Close",
  },
  {
    id: "wardrobes",
    title: "Walk-in Dressing Suites & Wardrobes",
    subtitle: "Master Bedroom Storage",
    category: "Bedroom",
    description: "Floor-to-ceiling synchronized sliding doors, bronze fluted glass panels, motion-activated ambient jewelry drawers, and valet organizers.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
    features: ["Velvet-lined watch & jewelry inserts", "Built-in dehumidifier channels", "Soft-cushion synchronized sliders"],
    timberOptions: "European White Oak / Walnut",
    hardwareTier: "Hafele Slido Smooth Rails",
  },
  {
    id: "dining-tables",
    title: "Live-Edge Dining Tables & Slab Desks",
    subtitle: "Statement Heirloom Centerpieces",
    category: "Dining & Office",
    description: "Single-slab live edge Indian Rosewood (Sheesham) and Walnut with butterfly key inlays, hand-buffed organic oil finish, and powder-coated steel bases.",
    image: "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=800&q=80",
    features: ["Hand-chiseled butterfly keys", "Nano-ceramic scratch resistance", "Single log continuous grain match"],
    timberOptions: "Solid Sheesham / American Walnut",
    hardwareTier: "Concealed Heavy-Gauge Steel Ties",
  },
  {
    id: "beds",
    title: "Hydraulic Floating Platform Beds",
    subtitle: "Acoustic Padded Headboards",
    category: "Bedroom",
    description: "Zero-squeak solid wood frame with silent gas-lift pneumatic storage, cantilever floating nightstands, and integrated wireless fast charging docks.",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
    features: ["Silent heavy-duty gas pistons", "Hidden perimeter floor LED", "Built-in Qi fast wireless pads"],
    timberOptions: "Solid Burma Teak / White Oak",
    hardwareTier: "German Gas Piston Mechanisms",
  },
  {
    id: "wall-paneling",
    title: "Architectural Wall Paneling & Partitions",
    subtitle: "Spatial Room Dividers",
    category: "Interior Architecture",
    description: "Geometric acoustic slats, fluted wood baffles, pivot partition jalis, and seamless hidden doors that blend flawlessly into surrounding walls.",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
    features: ["Integrated concealed pivot doors", "Sound dampening acoustic backing", "Continuous grain bookmatching"],
    timberOptions: "Smoked Oak / Natural Teak Veneer",
    hardwareTier: "FritsJurgens Concealed Pivot",
  },
]

export const Services: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All")
  const categories = ["All", "Living Space", "Kitchen & Dining", "Bedroom", "Dining & Office", "Interior Architecture"]

  const filteredServices = activeCategory === "All" 
    ? SERVICES 
    : SERVICES.filter((s) => s.category === activeCategory)

  return (
    <section
      id="services"
      className="pt-6 pb-20 lg:pt-8 lg:pb-24 bg-[#faf8f5] text-stone-900 relative overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-amber-200/30 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-stone-300/30 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <ScrollFadeIn direction="up" distance={25} className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-900/5 border border-amber-900/15 text-amber-900 text-xs font-semibold uppercase tracking-wider mb-3 shadow-sm">
            <Hammer className="w-3.5 h-3.5 text-amber-600" />
            <span>Master Crafts & Bespoke Services</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-stone-900 mb-3">
            Handcrafted Architectural <span className="text-amber-700">Woodwork Solutions</span>
          </h2>
          <p className="text-stone-600 text-sm md:text-base leading-relaxed">
            Every piece is designed from scratch to fit your room's exact millimeter measurements, built with seasoned solid timbers and premium German motion hardware.
          </p>
        </ScrollFadeIn>

        {/* Category Filters */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeCategory === cat
                  ? "bg-stone-900 text-amber-300 shadow-md scale-105"
                  : "bg-white text-stone-600 border border-stone-200 hover:border-stone-400 hover:bg-stone-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Showcase Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="bg-white rounded-3xl border border-stone-200/90 overflow-hidden shadow-lg hover:shadow-2xl hover:border-amber-700/40 transition-all duration-300 flex flex-col group"
            >
              {/* Image Preview with Badges */}
              <div className="relative aspect-[16/10] overflow-hidden bg-stone-900">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent opacity-80" />

                {/* Category & Popular Tag */}
                <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-stone-900/85 backdrop-blur-md text-[11px] font-semibold text-amber-300 border border-amber-500/30">
                    {service.category}
                  </span>
                  {service.popular && (
                    <span className="px-2.5 py-1 rounded-full bg-amber-500 text-stone-950 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-md">
                      <Flame className="w-3 h-3 fill-stone-950" />
                      Popular
                    </span>
                  )}
                </div>

                {/* Subtitle at bottom of image */}
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <div className="text-xs text-amber-300 font-medium">{service.subtitle}</div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-stone-900 group-hover:text-amber-800 transition-colors mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {/* Feature Highlights */}
                  <div className="space-y-1.5 mb-5 border-t border-stone-100 pt-3">
                    {service.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-stone-700">
                        <Check className="w-3.5 h-3.5 text-amber-600 shrink-0 font-bold" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer: Specs & Inquiry Button */}
                <div className="border-t border-stone-200/80 pt-4 mt-auto">
                  <div className="flex items-center justify-between text-[11px] text-stone-500 mb-3 font-medium">
                    <span>🪵 {service.timberOptions.split("/")[0]}</span>
                    <span>⚙️ {service.hardwareTier.split(" ")[0]}</span>
                  </div>

                  <a
                    href="#inquiry"
                    className="w-full py-2.5 px-4 rounded-xl bg-stone-900 hover:bg-stone-800 text-amber-300 font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm group-hover:bg-amber-700 group-hover:text-white transition-all"
                  >
                    <span>Request Custom Quote</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Guarantee Strip */}
        <div className="mt-12 bg-white rounded-2xl border border-stone-200 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-stone-900 text-sm">Have a unique custom architectural drawing?</div>
              <div className="text-xs text-stone-500">We work directly from 2D architectural blueprints and custom sketches.</div>
            </div>
          </div>
          <a
            href="#inquiry"
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs whitespace-nowrap shadow-md transition-all text-center"
          >
            Upload Blueprint for Estimation
          </a>
        </div>

      </div>
    </section>
  )
}

export default Services

