import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Sparkles, 
  Send, 
  Phone, 
  MessageCircle, 
  MapPin, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  LocateFixed, 
  ExternalLink,
  Hammer,
  ArrowRight,
  ShieldCheck
} from "lucide-react"
import { ScrollFadeIn } from "../components/common/ScrollFadeIn"

export const Inquiry: React.FC = () => {
  const [fullName, setFullName] = useState("")
  const [phone, setPhone] = useState("")
  
  // Google Maps / Location state
  const [address, setAddress] = useState("Civil Lines, Ludhiana, Punjab")
  const [coordinates, setCoordinates] = useState({ lat: 30.9010, lng: 75.8573 })
  const [isLocating, setIsLocating] = useState(false)
  const [mapQuery, setMapQuery] = useState("Civil Lines, Ludhiana, Punjab")

  // Date & Time
  const [visitDate, setVisitDate] = useState("")
  const [visitTimeSlot, setVisitTimeSlot] = useState("10:00 AM - 01:00 PM (Morning)")

  // Notes (optional)
  const [projectNotes, setProjectNotes] = useState("")

  // Submit state
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")

  // Handle GPS Auto-detect location
  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.")
      return
    }
    setIsLocating(true)
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords
        setCoordinates({ lat: latitude, lng: longitude })
        const coordString = `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`
        setAddress(`GPS Pinned Location (${coordString})`)
        setMapQuery(`${latitude},${longitude}`)
        setIsLocating(false)
      },
      (err) => {
        console.warn("Location access denied or failed:", err)
        setIsLocating(false)
        alert("Could not detect location. Please type your address manually.")
      },
      { timeout: 10000 }
    )
  }

  // Update map query on address blur or enter
  const handleAddressChange = (val: string) => {
    setAddress(val)
    setMapQuery(val || "Ludhiana, Punjab")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!fullName.trim() || !phone.trim()) {
      setErrorMsg("Please fill in your Name and Phone Number.")
      return
    }
    setErrorMsg("")
    setIsSubmitting(true)

    // Construct WhatsApp notification payload
    const messageText = encodeURIComponent(
      `Hello Master Craftsman Avtar Singh Ji,\n\nI would like to book an In-Home Consultation & Site Visit.\n\n*1. Name:* ${fullName}\n*2. Phone:* ${phone}\n*3. Location:* ${address}\n*4. Preferred Date & Time:* ${visitDate || "Earliest Available"} (${visitTimeSlot})\n*5. Project Notes:* ${projectNotes || "None"}`
    )

    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      window.open(`https://wa.me/917973340793?text=${messageText}`, "_blank")
    }, 1000)
  }

  const gmapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=&z=14&ie=UTF8&iwloc=&output=embed`
  const gmapsDirectLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address || mapQuery)}`

  return (
    <section id="inquiry" className="py-24 bg-[#faf8f5] text-stone-900 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-amber-200/40 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-stone-300/30 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <ScrollFadeIn direction="up" distance={25} className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-900/5 border border-amber-900/15 text-amber-900 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Direct Workshop Connect</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-stone-900 mb-4">
            Book In-Home Consultation & <span className="text-amber-700">Site Visit</span>
          </h2>
          <p className="text-stone-600 text-base md:text-lg">
            Consult directly with Master Craftsman Avtar Singh. Get exact room dimensions, expert timber recommendations, and a zero-obligation custom design quote.
          </p>
        </ScrollFadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Workshop Trust & Direct Contact Cards (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            
            {/* Master Craftsman Trust Card */}
            <div className="bg-stone-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-stone-800 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                  <Hammer className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-display text-white">Avtar Singh</h3>
                  <div className="text-xs text-amber-400 font-semibold uppercase tracking-wider">
                    Master Craftsman & Founder
                  </div>
                  <div className="text-xs text-stone-400 mt-0.5">32+ Years Crafting in Ludhiana</div>
                </div>
              </div>

              <div className="space-y-4 text-xs text-stone-300 border-y border-stone-800 py-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>Zero Obligation Site Visit:</strong> Complete in-person room measurement and custom woodwork layout consultation.</span>
                </div>
              </div>

              <div className="pt-5 flex items-center justify-between text-xs text-stone-400">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-400" />
                  <span>Typical Response: ~15 mins</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>500+ Finished Homes</span>
                </div>
              </div>
            </div>

            {/* Direct Quick Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="https://wa.me/917973340793?text=Hi%20Avtar%20Singh%20Ji,%20I%20would%20like%20to%20consult%20for%20custom%20woodwork%20furniture."
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-3 shadow-lg shadow-emerald-600/20 transition-all hover:scale-[1.02]"
              >
                <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-[10px] text-emerald-100 uppercase tracking-wider">Fastest Connect</div>
                  <div>Chat on WhatsApp</div>
                </div>
              </a>

              <a
                href="tel:+919814275529"
                className="p-4 rounded-2xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs flex items-center gap-3 shadow-lg shadow-stone-900/10 border border-stone-800 transition-all hover:scale-[1.02]"
              >
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-[10px] text-amber-400 uppercase tracking-wider">Direct Call</div>
                  <div>+91 98142 75529</div>
                </div>
              </a>
            </div>

          </motion.div>

          {/* Right Column: Complete Specified Form (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-stone-200/90 shadow-xl relative"
          >
            
            {/* Form Success Overlay */}
            <AnimatePresence>
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-20 bg-white/98 rounded-3xl p-8 flex flex-col items-center justify-center text-center backdrop-blur-md"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4 shadow-inner">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold font-display text-stone-900 mb-2">
                    Consultation Booked Successfully!
                  </h3>
                  <p className="text-stone-600 text-sm max-w-md mb-6 leading-relaxed">
                    Thank you, <strong>{fullName}</strong>. Avtar Singh will contact you at <strong>{phone}</strong> to confirm your site visit for <strong>{visitDate || "the upcoming appointment"}</strong> ({visitTimeSlot}).
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false)
                      setFullName("")
                      setPhone("")
                      setProjectNotes("")
                    }}
                    className="px-6 py-3 rounded-xl bg-stone-900 text-amber-300 font-bold text-xs shadow-md hover:bg-stone-800 transition-all"
                  >
                    Submit Another Booking
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Form Header */}
              <div>
                <h3 className="text-xl font-bold font-display text-stone-900">
                  Book In-Home Consultation & Site Visit
                </h3>
                <p className="text-xs text-stone-500 mt-1">
                  Complete the details below to schedule your personal site visit in Ludhiana & Punjab.
                </p>
              </div>

              {errorMsg && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                  ⚠️ {errorMsg}
                </div>
              )}

              {/* 1. Name & Phone No. (Required) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                    1. Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#faf8f5] border border-stone-300 focus:border-amber-600 focus:bg-white focus:outline-none text-stone-900 text-sm transition-all shadow-inner"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                    2. Phone No. <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#faf8f5] border border-stone-300 focus:border-amber-600 focus:bg-white focus:outline-none text-stone-900 text-sm transition-all shadow-inner"
                  />
                </div>
              </div>

              {/* 3. Exact Location on Google Maps (GMaps API Integration) */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700">
                    3. Exact Location on Google Maps <span className="text-rose-500">*</span>
                  </label>
                  <button
                    type="button"
                    onClick={handleDetectLocation}
                    disabled={isLocating}
                    className="inline-flex items-center gap-1.5 text-xs text-amber-800 hover:text-amber-900 font-semibold cursor-pointer"
                  >
                    <LocateFixed className="w-3.5 h-3.5 text-amber-700" />
                    <span>{isLocating ? "Detecting GPS..." : "Use Current GPS Location"}</span>
                  </button>
                </div>

                <div className="relative mb-2">
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => handleAddressChange(e.target.value)}
                    placeholder="Enter street, area, landmark, or house number in Ludhiana"
                    className="w-full pl-10 pr-24 py-3.5 rounded-xl bg-[#faf8f5] border border-stone-300 focus:border-amber-600 focus:bg-white focus:outline-none text-stone-900 text-sm transition-all"
                  />
                  <MapPin className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <a
                    href={gmapsDirectLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-stone-200 hover:bg-stone-300 text-stone-800 text-[10px] font-bold flex items-center gap-1 transition-colors"
                  >
                    <span>GMaps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                {/* Google Maps Live Interactive Embed */}
                <div className="relative h-44 w-full rounded-2xl overflow-hidden border border-stone-300 shadow-sm bg-stone-100">
                  <iframe
                    title="Google Maps Location Preview"
                    src={gmapsEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="absolute bottom-2 left-2 bg-stone-950/80 backdrop-blur-md text-amber-300 text-[10px] font-semibold px-2.5 py-1 rounded-md border border-amber-500/20">
                    📍 Pinned Site Location: {address || "Ludhiana, Punjab"}
                  </div>
                </div>
              </div>

              {/* 4. Preferred Date & Time for Visit */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                    4a. Preferred Date for Visit
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#faf8f5] border border-stone-300 focus:border-amber-600 focus:bg-white focus:outline-none text-stone-900 text-sm transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                    4b. Preferred Time Slot
                  </label>
                  <select
                    value={visitTimeSlot}
                    onChange={(e) => setVisitTimeSlot(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#faf8f5] border border-stone-300 focus:border-amber-600 focus:bg-white focus:outline-none text-stone-900 text-xs font-medium transition-all"
                  >
                    <option value="10:00 AM - 01:00 PM (Morning)">10:00 AM - 01:00 PM (Morning)</option>
                    <option value="02:00 PM - 05:00 PM (Afternoon)">02:00 PM - 05:00 PM (Afternoon)</option>
                    <option value="05:00 PM - 08:00 PM (Evening)">05:00 PM - 08:00 PM (Evening)</option>
                    <option value="Anytime / Call to confirm">Anytime / Call to confirm</option>
                  </select>
                </div>
              </div>

              {/* 5. Project Details Notes (Optional) */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  5. Project Details & Notes <span className="text-stone-400 font-normal">(Optional)</span>
                </label>
                <textarea
                  rows={3}
                  value={projectNotes}
                  onChange={(e) => setProjectNotes(e.target.value)}
                  placeholder="e.g. 12ft living room wall for fluted walnut TV console, or custom walk-in wardrobe with glass doors..."
                  className="w-full px-4 py-3 rounded-xl bg-[#faf8f5] border border-stone-300 focus:border-amber-600 focus:bg-white focus:outline-none text-stone-900 text-xs leading-relaxed resize-none transition-all"
                />
              </div>

              {/* Submit Action Button */}
              <div className="pt-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-sm shadow-xl shadow-amber-500/25 flex items-center justify-center gap-2.5 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-stone-950 border-t-transparent rounded-full animate-spin" />
                      <span>Scheduling Site Consultation...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Book Consultation & Site Measurement</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
                <div className="text-center text-[11px] text-stone-500 mt-2.5">
                  🔒 100% Free Consultation • Zero Obligation • Direct Confirmation with Avtar Singh
                </div>
              </div>

            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Inquiry
