import React from "react"
import { motion } from "framer-motion"
import { Sparkles, MapPin, Clock, Phone, MessageCircle, Navigation, ShieldCheck } from "lucide-react"
import { ScrollFadeIn } from "../components/common/ScrollFadeIn"

export const Location: React.FC = () => {
  return (
    <section id="location" className="py-24 bg-[#141210] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <ScrollFadeIn direction="up" distance={25} className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Studio & Timber Workshop</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-white mb-4">
            Visit Our Artisan Workshop & <span className="text-amber-400">Experience the Timber</span>
          </h2>
          <p className="text-stone-300 text-base md:text-lg">
            Schedule an in-person visit to inspect seasoned timber slabs, examine our joinery samples, and review full-scale material mockups.
          </p>
        </ScrollFadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Workshop Details (5 cols) */}
          <div className="lg:col-span-5 space-y-6 bg-stone-900/90 border border-stone-800 rounded-3xl p-6 sm:p-8 backdrop-blur-md">
            <h3 className="text-xl font-bold font-display text-white mb-2">
              Studio & Craft Workshop
            </h3>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-stone-950/80 border border-stone-800">
                <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-stone-200 text-xs">Main Workshop & Design Studio</div>
                  <div className="text-stone-400 mt-0.5">Plot 42, Artisan Industrial Estate, Off Link Road, Andheri West, Mumbai, Maharashtra 400053</div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-stone-950/80 border border-stone-800">
                <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-stone-200 text-xs">Operating Hours (By Appointment)</div>
                  <div className="text-stone-400 mt-0.5">Monday – Saturday: 9:00 AM – 7:30 PM</div>
                  <div className="text-amber-400 text-[11px] mt-0.5 font-medium">Sunday: Reserved for Site Measurements</div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-stone-950/80 border border-stone-800">
                <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-stone-200 text-xs">Direct Craftsman Helpline</div>
                  <div className="text-stone-400 mt-0.5">+91 98765 43210 / +91 98765 43211</div>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href="https://maps.google.com/?q=Andheri+West+Mumbai"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Driving Directions</span>
              </a>

              <a
                href="https://wa.me/919876543210?text=Hi%20Craft%20%26%20Grain,%20I'd%20like%20to%20book%20a%20workshop%20visit!"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-semibold text-xs flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Studio</span>
              </a>
            </div>
          </div>

          {/* Workshop Showcase Image (7 cols) */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl border border-stone-800 bg-stone-900 group">
              <img
                src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80"
                alt="Craftsman workshop featuring seasoned timber and precision machinery"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-black/20" />

              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-stone-900/80 backdrop-blur-md border border-stone-700/60 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-amber-400">Master Woodworking Facility</div>
                  <div className="text-stone-300 text-[11px]">Equipped with Festool & Altendorf German precision woodworking machinery</div>
                </div>
                <div className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30 text-[11px] shrink-0">
                  Open for Tours
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Location
