import React from "react"
import { motion } from "framer-motion"
import { Sparkles, ArrowRight, Layers, Hammer } from "lucide-react"

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="home"
      className="relative flex items-center overflow-hidden bg-[#faf8f5] pt-24 sm:pt-28 lg:pt-32 pb-10 sm:pb-14 lg:pb-16"
    >
      {/* Warm artisan ambient lighting glow */}
      <div className="absolute -top-24 right-1/4 w-[600px] h-[600px] bg-amber-200/35 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-[-80px] w-[500px] h-[500px] bg-stone-300/30 rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative wood grain subtle pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#c9946a_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          
          {/* Left Column: Headline, Description & Direct CTAs (6 Cols) */}
          <div className="lg:col-span-6 flex flex-col items-start text-left z-20">
            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-6xl lg:text-[62px] font-bold text-stone-900 leading-[1.08] tracking-tight mb-5"
            >
              Your Space. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#995d3f] via-[#c98344] to-[#d4a853]">
                Your Vision.
              </span>{" "}
              <br />
              Masterfully Crafted.
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-stone-600 max-w-xl mb-7 leading-relaxed font-normal"
            >
              From solid Burma teak wardrobes to fluted acoustic media walls and seamless modular kitchens — visualize your dream furniture in <span className="font-semibold text-stone-900">AI 3D</span> before our master craftsmen cut a single plank.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3 w-full sm:w-auto mb-8"
            >
              <button
                onClick={() => scrollTo("design")}
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-stone-900 to-stone-800 hover:from-stone-800 hover:to-stone-700 text-amber-300 font-semibold text-sm shadow-xl shadow-stone-900/15 flex items-center justify-center gap-2.5 transition-all hover:scale-[1.02] active:scale-[0.98] group"
              >
                <Sparkles className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform" />
                <span>AI 3D Studio</span>
                <span className="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[10px] font-bold border border-amber-400/30">
                  Coming Soon
                </span>
                <ArrowRight className="w-4 h-4 text-amber-400 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => scrollTo("transformations")}
                className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-white hover:bg-stone-50 text-stone-800 font-semibold text-sm border border-stone-300/80 shadow-sm flex items-center justify-center gap-2 transition-all hover:border-amber-700/30"
              >
                <Layers className="w-4 h-4 text-amber-700" />
                <span>Explore Before / After</span>
              </button>
            </motion.div>

            {/* Live Trust Metrics Bar (Experience & Completed Projects) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="grid grid-cols-2 gap-8 sm:gap-12 pt-5 border-t border-stone-200/80 w-full max-w-md"
            >
              <div>
                <div className="text-2xl sm:text-3xl font-bold font-display text-stone-900">15+</div>
                <div className="text-xs sm:text-sm text-stone-500 font-medium mt-0.5">Years of Craft Mastery</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold font-display text-stone-900">450+</div>
                <div className="text-xs sm:text-sm text-stone-500 font-medium mt-0.5">Bespoke Projects Completed</div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Prominent Owner Sticker Cutout & Floating Passion Text (6 Cols) */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center text-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative flex flex-col items-center w-full"
            >
              {/* Subtle back ambient glow behind the cutout */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 sm:w-80 h-64 sm:h-80 bg-gradient-to-tr from-amber-400/20 via-amber-200/30 to-transparent rounded-full blur-2xl pointer-events-none -z-10" />

              {/* Owner Sticker with Subtle Floating Levitation */}
              <motion.div
                animate={{
                  y: [0, -6, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative w-full max-w-[260px] sm:max-w-[310px] lg:max-w-[350px] flex justify-center pt-2"
              >
                <img
                  src="/avtar-singh-sticker.png"
                  alt="Avtar Singh — Master Craftsman"
                  className="w-full max-h-[300px] sm:max-h-[340px] lg:max-h-[380px] object-contain hover:scale-[1.03] transition-transform duration-500 cursor-pointer"
                  style={{
                    filter: "drop-shadow(0 0 16px rgba(193, 138, 88, 0.45)) drop-shadow(0 10px 22px rgba(150, 95, 45, 0.28)) drop-shadow(0 0 2px rgba(212, 168, 83, 0.5))",
                  }}
                />
              </motion.div>

              {/* Floating Text Under Picture */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-4 flex flex-col items-center text-center max-w-lg px-4"
              >
                {/* Name */}
                <h3 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight leading-tight">
                  Avtar Singh
                </h3>

                {/* Subtitle */}
                <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm uppercase tracking-widest font-semibold text-amber-800 mt-1">
                  <Hammer className="w-3.5 h-3.5 text-amber-600 animate-spin-slow" />
                  <span>Founder & Master Craftsman</span>
                </div>

                {/* Professional Passion Quote */}
                <p className="text-stone-600 text-sm sm:text-base italic font-medium leading-relaxed mt-3 max-w-md">
                  "Every plank of wood carries a natural soul. When we shape it with patience and precision, we aren't just making furniture — we're creating an heirloom that lives with your family for generations."
                </p>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero
