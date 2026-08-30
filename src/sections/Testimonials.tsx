import React from "react"
import { motion } from "framer-motion"
import { Sparkles, Star, Quote, CheckCircle2 } from "lucide-react"
import { ScrollFadeIn } from "../components/common/ScrollFadeIn"

export interface Testimonial {
  id: string
  name: string
  location: string
  project: string
  rating: number
  review: string
  avatar: string
  verified: boolean
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Priya & Anand Sharma",
    location: "Pali Hill, Bandra West",
    project: "Custom Fluted Walnut Wardrobe & TV Unit",
    rating: 5,
    review: "The craftsmanship is nothing short of world-class. Our floor-to-ceiling wardrobe was executed with sub-millimeter precision. The Blum soft-close motions and concealed warm lighting feel like a 5-star hotel suite.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    verified: true,
  },
  {
    id: "2",
    name: "Rahul & Meera Mehta",
    location: "Worli, Mumbai",
    project: "Dual-Tone Marine Ply Modular Kitchen",
    rating: 5,
    review: "Visualizing the space with their 3D concept before cutting the timber gave us total peace of mind. Delivered right on the 21-day timeline with zero mess during on-site installation.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    verified: true,
  },
  {
    id: "3",
    name: "Vikramjit Singh",
    location: "Boat Club Road, Pune",
    project: "Live-Edge Rosewood Dining & Study Suite",
    rating: 5,
    review: "The natural grain finish on our 10-seater Sheesham table is breathtaking. You can immediately tell this is genuine seasoned solid wood that will last for generations.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    verified: true,
  },
]

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-[#faf8f5] text-stone-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <ScrollFadeIn direction="up" distance={25} className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-900/5 border border-amber-900/15 text-amber-900 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Verified Client Stories</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-stone-900 mb-4">
            Trusted by Discerning <span className="text-amber-700">Homeowners</span>
          </h2>
          <p className="text-stone-600 text-base md:text-lg">
            Over 450+ custom residential furniture commissions completed across Mumbai, Pune, and Alibaug.
          </p>
        </ScrollFadeIn>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              className="bg-white rounded-3xl p-8 border border-stone-200/80 shadow-lg hover:shadow-2xl hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between relative group"
            >
              <Quote className="w-10 h-10 text-amber-900/10 absolute top-6 right-6 group-hover:text-amber-600/20 group-hover:scale-110 transition-all" />

              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-amber-500 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400 group-hover:rotate-6 transition-transform" />
                  ))}
                </div>

                <p className="text-stone-700 text-sm leading-relaxed mb-6 italic">
                  "{t.review}"
                </p>
              </div>

              <div className="pt-6 border-t border-stone-100 flex items-center gap-3.5">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-amber-500/30 group-hover:scale-105 transition-transform"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-sm text-stone-900">{t.name}</span>
                    {t.verified && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                  </div>
                  <div className="text-xs text-stone-500">{t.location}</div>
                  <div className="text-[11px] text-amber-800 font-medium mt-0.5">{t.project}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Testimonials