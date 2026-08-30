import React from "react"
import { Hammer, Sparkles, Phone, MessageCircle, Mail, MapPin, ArrowRight, ShieldCheck, Instagram, Facebook } from "lucide-react"

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0f0d0c] text-white pt-20 pb-12 border-t border-stone-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-stone-800">
          
          {/* Brand Col (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-stone-950 flex items-center justify-center font-bold">
                <Hammer className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-2xl font-bold tracking-tight text-white">
                  Craft <span className="text-amber-400">&</span> Grain
                </span>
                <span className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">
                  Master Woodcraft Studio
                </span>
              </div>
            </div>

            <p className="text-stone-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Specialists in bespoke architectural woodwork, solid Burma teak furniture, fluted media consoles, and luxury modular kitchens crafted with generational timber.
            </p>

            <div className="flex items-center gap-2 text-xs text-amber-400 font-semibold pt-2">
              <ShieldCheck className="w-4 h-4" />
              <span>10-Year Comprehensive Mechanical & Timber Warranty</span>
            </div>
          </div>

          {/* Quick Navigation (3 cols) */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <h4 className="font-bold uppercase tracking-wider text-amber-400 text-xs">Explore Showroom</h4>
            <ul className="space-y-2.5 text-stone-400">
              <li>
                <a href="#transformations" className="hover:text-white transition-colors">Before & After Transformations</a>
              </li>
              <li>
                <a href="#design" className="hover:text-white transition-colors flex items-center justify-between">
                  <span>AI 3D Room Visualizer</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-medium">Soon</span>
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">Artisan Workshop Story</a>
              </li>
              <li>
                <a href="#inquiry" className="hover:text-white transition-colors">Book Studio Consultation</a>
              </li>
            </ul>
          </div>

          {/* Furniture Categories (2 cols) */}
          <div className="lg:col-span-2 space-y-3 text-xs">
            <h4 className="font-bold uppercase tracking-wider text-amber-400 text-xs">Custom Crafts</h4>
            <ul className="space-y-2.5 text-stone-400">
              <li><a href="#work" className="hover:text-white transition-colors">Fluted TV Consoles</a></li>
              <li><a href="#work" className="hover:text-white transition-colors">Walk-in Wardrobes</a></li>
              <li><a href="#work" className="hover:text-white transition-colors">Modular Kitchens</a></li>
              <li><a href="#work" className="hover:text-white transition-colors">Live-Edge Tables</a></li>
              <li><a href="#work" className="hover:text-white transition-colors">Executive Desks</a></li>
              <li><a href="#work" className="hover:text-white transition-colors">Bespoke Wall Paneling</a></li>
            </ul>
          </div>

          {/* Contact / Consultation (3 cols) */}
          <div className="lg:col-span-3 space-y-4 text-xs">
            <h4 className="font-bold uppercase tracking-wider text-amber-400 text-xs">Direct Workshop Connect</h4>
            
            <div className="space-y-3 text-stone-400">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="tel:+919814275529" className="hover:text-white transition-colors font-mono">
                  +91 98142 75529
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href="https://wa.me/917973340793"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors text-emerald-400 font-semibold"
                >
                  Chat on WhatsApp (+91 79733 40793)
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>Ludhiana, Punjab</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#inquiry"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs shadow-md transition-all hover:scale-105"
              >
                <span>Book In-Home Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div>
            © {new Date().getFullYear()} Craft & Grain. Master Woodcraft & Architectural Interiors.
          </div>
          <div className="flex items-center gap-6">
            <a href="#home" className="hover:text-stone-300 transition-colors">Privacy Policy</a>
            <a href="#home" className="hover:text-stone-300 transition-colors">Terms of Craft</a>
            <a href="#home" className="hover:text-stone-300 transition-colors">Warranty Terms</a>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer
