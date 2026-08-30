import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, ArrowRight, ShieldCheck, Check, Bell, Compass, Layers, Cpu, Hammer } from "lucide-react"

const ROADMAP_PILLARS = [
  {
    icon: Compass,
    title: "Exact Room Dimension Scan",
    desc: "AI room scanner detecting wall tolerances, electrical switchboard locations, and ceiling beam heights automatically.",
  },
  {
    icon: Layers,
    title: "Photorealistic Timber Texturing",
    desc: "Direct simulation of authentic Burma Teak, White Oak, and Rosewood grains under 3000K warm architectural lighting.",
  },
  {
    icon: Cpu,
    title: "German Hardware Joinery Engine",
    desc: "Automated calculation of Blum, Hafele, and Hettich concealed hinges, soft-close drawers, and sliding tracks.",
  },
  {
    icon: ShieldCheck,
    title: "Master Craftsman Cut-Sheet",
    desc: "Instant conversion of approved 3D renders into millimeter cutting diagrams for our workshop woodcutters.",
  },
]

export const AIDesigner: React.FC = () => {
  const [waitlistInput, setWaitlistInput] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!waitlistInput.trim()) return
    setIsSubmitted(true)
  }

  return (
    <section id="design" className="py-24 bg-[#12100e] text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.08, 0.15, 0.08],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/4 left-0 w-[550px] h-[550px] bg-amber-600 rounded-full blur-[150px] pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.06, 0.14, 0.06],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute bottom-10 right-0 w-[550px] h-[550px] bg-amber-500 rounded-full blur-[150px] pointer-events-none"
      />

      {/* Blueprint grid accent */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#fbbf2406_1px,transparent_1px),linear-gradient(to_bottom,#fbbf2406_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header with Coming Soon Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>AI Furniture Studio • Coming Soon</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-white mb-4">
            AI 3D Room Visualizer{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500">
              In Development
            </span>
          </h2>
          
          <p className="text-stone-300 text-base md:text-lg leading-relaxed">
            We are training custom high-fidelity architectural rendering models to let you photograph your room and visualize bespoke woodwork with real timber grains, fluted paneling, and German hardware before cutting starts.
          </p>
        </motion.div>

        {/* 4 Feature Pillars In Development with Staggered Scroll Animation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {ROADMAP_PILLARS.map((cap, index) => {
            const Icon = cap.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                className="bg-stone-900/80 border border-stone-800/90 hover:border-amber-500/50 rounded-2xl p-6 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-amber-500/10 group backdrop-blur-sm relative overflow-hidden"
              >
                {/* Subtle card glow accent */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/15 transition-all" />

                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-400 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-amber-500/20 transition-all duration-300 shadow-inner">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
                  {cap.title}
                </h3>
                <p className="text-xs text-stone-400 leading-relaxed">
                  {cap.desc}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* Early Access Notification & Direct Booking Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-r from-stone-900 via-[#1c1815] to-stone-900 border border-amber-500/30 p-8 sm:p-12 relative overflow-hidden shadow-2xl"
        >
          
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            <div className="md:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 text-amber-400 text-[11px] font-bold uppercase tracking-wider">
                <Bell className="w-3.5 h-3.5 animate-bounce" />
                <span>Early Access Waitlist</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold font-display text-white">
                Get notified when the AI Studio launches.
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Join our priority waitlist to get early access when the generative visualizer goes live, plus an exclusive 10% discount on your carpentry fabrication.
              </p>

              <div className="pt-2">
                <a
                  href="#inquiry"
                  className="inline-flex items-center gap-2 text-xs text-amber-400 hover:text-amber-300 font-semibold group transition-all"
                >
                  <span className="underline underline-offset-4">Need a custom piece right now? Book an In-Home Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            <div className="md:col-span-5">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-amber-500/15 border border-amber-500/40 rounded-2xl p-5 text-center space-y-2 shadow-lg backdrop-blur-md"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", damping: 12, stiffness: 200 }}
                      className="w-11 h-11 rounded-full bg-amber-500 text-stone-950 flex items-center justify-center mx-auto font-bold shadow-lg"
                    >
                      <Check className="w-5 h-5" />
                    </motion.div>
                    <h4 className="font-bold text-white text-sm">You're on the Priority List!</h4>
                    <p className="text-xs text-stone-300">
                      We'll notify you as soon as the AI Studio opens for public access.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleWaitlistSubmit}
                    className="space-y-3"
                  >
                    <div>
                      <input
                        type="text"
                        required
                        value={waitlistInput}
                        onChange={(e) => setWaitlistInput(e.target.value)}
                        placeholder="Enter phone or email address..."
                        className="w-full bg-stone-950/90 border border-stone-700 focus:border-amber-400 rounded-xl px-4 py-3 text-xs sm:text-sm text-stone-100 placeholder-stone-500 focus:outline-none transition-colors"
                      />
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-stone-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 transition-all"
                    >
                      <Bell className="w-4 h-4" />
                      <span>Notify Me on Launch</span>
                    </motion.button>
                    <div className="text-[10px] text-stone-500 text-center">
                      No spam. You'll only receive an update when the AI Studio goes live.
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default AIDesigner
