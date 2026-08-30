import React from "react"
import { motion } from "framer-motion"
import { Sparkles, Award, Hammer, MapPin, Users, Trophy } from "lucide-react"
import { ScrollFadeIn } from "../components/common/ScrollFadeIn"

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#faf8f5] text-stone-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <ScrollFadeIn direction="up" distance={25} className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-900/5 border border-amber-900/15 text-amber-900 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Master Craftsman Story & Philosophy</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-stone-900 mb-4">
            Built by Hand. <span className="text-amber-700">Engineered for Generations.</span>
          </h2>
          <p className="text-stone-600 text-base md:text-lg">
            For over 15 years, our dedicated workshop has resisted flatpack mass manufacturing. We believe every piece of furniture in your home should be an heirloom.
          </p>
        </ScrollFadeIn>

        {/* Master Craftsman 5-Step Journey & Line Roadmap */}
        <div className="bg-white rounded-3xl border border-stone-200/80 p-8 lg:p-12 shadow-xl relative overflow-hidden">
          {/* Subtle decorative background pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(#c9946a_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none" />
          
          <div className="relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs uppercase tracking-widest font-bold text-amber-700 bg-amber-100/60 px-3.5 py-1 rounded-full border border-amber-300/40">
                The Artisan's 30+ Year Legacy
              </span>
              <h3 className="text-2xl sm:text-4xl font-bold font-display text-stone-900 mt-3 tracking-tight">
                A Journey of Passion, Precision & Heritage
              </h3>
              <p className="text-stone-600 text-xs sm:text-sm mt-2">
                Trace the 5 pivotal chapters that built Ludhiana's most trusted bespoke woodworking practice.
              </p>
            </div>

            {/* Path & Line Journey Diagram */}
            <div className="relative">
              {/* Desktop Connecting SVG Path Line */}
              <div className="hidden lg:block absolute top-[44px] left-[5%] right-[5%] h-1 bg-gradient-to-r from-amber-300 via-amber-600 to-amber-700 rounded-full z-0">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-600 animate-pulse opacity-60" />
              </div>

              {/* Mobile / Tablet Vertical Line */}
              <div className="lg:hidden absolute top-8 bottom-8 left-8 w-1 bg-gradient-to-b from-amber-400 via-amber-600 to-amber-700 rounded-full z-0" />

              {/* 5 Journey Milestones Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-4 relative z-10">
                {[
                  {
                    step: "01",
                    year: "1992",
                    title: "Began the Craft",
                    desc: "Started rigorous training under veteran master carpenters, learning raw wood seasoning and hand joinery.",
                    icon: Hammer,
                    badge: "Foundation",
                  },
                  {
                    step: "02",
                    year: "1996",
                    title: "Independent Studio",
                    desc: "Established own dedicated carpentry workshop, pioneering bespoke solid timber home furniture.",
                    icon: Sparkles,
                    badge: "New Beginning",
                  },
                  {
                    step: "03",
                    year: "Growth",
                    title: "Ludhiana Relationships",
                    desc: "Built lasting trust with families, interior architects, and premier residences across Ludhiana city.",
                    icon: MapPin,
                    badge: "City-Wide Trust",
                  },
                  {
                    step: "04",
                    year: "Mentorship",
                    title: "Trained 12+ Craftsmen",
                    desc: "Personally mentored and trained 12+ skilled artisans, preserving traditional techniques and precision.",
                    icon: Users,
                    badge: "Master Artisan",
                  },
                  {
                    step: "05",
                    year: "Present",
                    title: "500+ Projects Built",
                    desc: "Delivered over 500+ bespoke architectural woodwork projects with zero compromise on quality.",
                    icon: Trophy,
                    badge: "Milestone",
                  },
                ].map((item, index) => {
                  const Icon = item.icon
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.12 }}
                      className="flex lg:flex-col items-start lg:items-center text-left lg:text-center group"
                    >
                      {/* Milestone Node / Circle on the Line */}
                      <div className="flex-shrink-0 relative mr-5 lg:mr-0 lg:mb-5">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-stone-900 border-2 border-amber-500/80 text-amber-400 flex flex-col items-center justify-center shadow-xl group-hover:scale-110 group-hover:border-amber-400 group-hover:bg-amber-950 transition-all">
                          <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-amber-400 group-hover:rotate-6 transition-transform" />
                          <span className="text-[10px] font-bold text-amber-300/80 mt-1 uppercase tracking-wider">
                            {item.year}
                          </span>
                        </div>
                        {/* Glowing Step Index Pin */}
                        <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-amber-500 text-stone-950 font-bold text-[10px] flex items-center justify-center shadow-md border-2 border-white">
                          {item.step}
                        </div>
                      </div>

                      {/* Milestone Content Card */}
                      <div className="bg-stone-50/80 border border-stone-200/80 hover:border-amber-400/50 p-4 sm:p-5 rounded-2xl flex-1 w-full transition-all group-hover:shadow-md group-hover:bg-amber-50/20">
                        <div className="text-[10px] uppercase font-bold text-amber-800 tracking-wider mb-1">
                          {item.badge}
                        </div>
                        <h4 className="text-base sm:text-lg font-bold font-display text-stone-900 mb-1.5 leading-snug">
                          {item.title}
                        </h4>
                        <p className="text-xs text-stone-600 leading-relaxed font-normal">
                          {item.desc}
                        </p>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>

            {/* Bottom Callout Banner */}
            <div className="mt-12 pt-8 border-t border-stone-200/80 flex items-center gap-3 bg-gradient-to-r from-amber-500/10 via-stone-100 to-amber-500/10 p-6 rounded-2xl border border-amber-200/40 text-left">
              <div className="w-12 h-12 rounded-xl bg-amber-500 text-stone-950 flex items-center justify-center font-bold shadow-md shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h5 className="font-display font-bold text-stone-900 text-base sm:text-lg">
                  3 Decades of Unmatched Handcrafted Integrity
                </h5>
                <p className="text-xs text-stone-600">
                  Direct oversight by Avtar Singh on every single cut, joinery, and finish.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

export default About
