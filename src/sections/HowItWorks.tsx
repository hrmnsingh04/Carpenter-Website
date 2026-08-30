import React from "react"
import { motion } from "framer-motion"
import { Sparkles, Camera, PenTool, Hammer, Truck, ArrowRight } from "lucide-react"
import { ScrollFadeIn } from "../components/common/ScrollFadeIn"

const STEPS = [
  {
    number: "01",
    title: "3D Laser Measurement & Concept",
    timeline: "Day 1 - 2",
    icon: Camera,
    desc: "Our master craftsman visits your space with precision laser meters to take mm-accurate structural dimensions and understand your interior aesthetic.",
    badge: "Free Consultation",
  },
  {
    number: "02",
    title: "AI 3D Renders & Timber Selection",
    timeline: "Day 3 - 4",
    icon: PenTool,
    desc: "Review photorealistic 3D concepts, examine real timber grain swatches (Teak, Walnut, White Oak), and approve the exact joinery specifications.",
    badge: "Material Lock",
  },
  {
    number: "03",
    title: "Handcrafted Workshop Assembly",
    timeline: "Day 5 - 16",
    icon: Hammer,
    desc: "Your furniture is built in our specialized facility using seasoned timber, interlocking mortise-and-tenon joints, and German Blum hardware.",
    badge: "Precision Craft",
  },
  {
    number: "04",
    title: "White-Glove Installation & Seal",
    timeline: "Day 17 - 18",
    icon: Truck,
    desc: "Our installation crew fits the completed piece seamlessly with zero dust, performs final hand-rubbed oil buffing, and hands over your 10-year warranty certificate.",
    badge: "Zero-Mess Handover",
  },
]

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 bg-[#faf8f5] text-stone-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <ScrollFadeIn direction="up" distance={25} className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-900/5 border border-amber-900/15 text-amber-900 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Seamless 4-Stage Process</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-stone-900 mb-4">
            From Blueprint to <span className="text-amber-700">Heirloom Quality</span>
          </h2>
          <p className="text-stone-600 text-base md:text-lg">
            A frictionless, transparent process designed to deliver bespoke architectural woodwork on schedule and within budget.
          </p>
        </ScrollFadeIn>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-bold font-display text-amber-900/20 group-hover:text-amber-700/40 transition-colors">
                      {step.number}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-amber-50 border border-amber-200/60 text-amber-800 text-[10px] font-bold uppercase tracking-wider">
                      {step.badge}
                    </span>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="font-bold text-base font-display text-stone-900 mb-2">
                    {step.title}
                  </h3>

                  <p className="text-stone-600 text-xs leading-relaxed mb-6">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-amber-800">
                  <span>Stage {step.number} Protocol</span>
                  <span className="text-stone-400 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA bar */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-stone-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <div className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">Ready to Start?</div>
            <h4 className="text-xl font-bold font-display">Book an In-Home Measurement with Our Master Carpenter</h4>
            <div className="text-xs text-stone-400 mt-1">Zero obligation consultation • Complete 3D room measurement & quote</div>
          </div>
          <a
            href="#inquiry"
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs shrink-0 shadow-lg shadow-amber-500/20 transition-all hover:scale-105 flex items-center gap-2"
          >
            <span>Book Site Measurement</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  )
}

export default HowItWorks
