import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, MapPin, X, ArrowRight, Eye, Images, ChevronLeft, ChevronRight, Check, FolderOpen, Layers, Filter } from "lucide-react"
import { ScrollFadeIn } from "../components/common/ScrollFadeIn"

export interface AlbumPhoto {
  id: string
  url: string
  title: string
  location: string
  timber: string
  description: string
}

export interface PortfolioAlbum {
  id: string
  title: string
  category: string
  subtitle: string
  coverImage: string
  photoCount: number
  description: string
  photos: AlbumPhoto[]
}

const CATEGORIES = ["All", "TV Units", "Wardrobes", "Kitchens", "Bedrooms", "Furniture", "Offices"]

const PORTFOLIO_ALBUMS: PortfolioAlbum[] = [
  {
    id: "tv-units",
    title: "Acoustic TV Walls & Media Consoles",
    category: "TV Units",
    subtitle: "Living Room Feature Walls",
    coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
    photoCount: 5,
    description: "Floating cantilever consoles, fluted acoustic slats, indirect warm 3000K LED channels, and concealed cable raceways.",
    photos: [
      {
        id: "tv-1",
        url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
        title: "Cantilevered Fluted Walnut Media Console",
        location: "Civil Lines, Ludhiana",
        timber: "Solid American Walnut & HDHMR Core",
        description: "Zero-sag cantilever bracket system with acoustic fluted back panel and integrated warm LED cove.",
      },
      {
        id: "tv-2",
        url: "https://images.unsplash.com/photo-1594040226829-7f251ab46d80?auto=format&fit=crop&w=1200&q=80",
        title: "Minimalist Teak Floating Console",
        location: "Sarabha Nagar, Ludhiana",
        timber: "Burma Teak & Natural Wood Oil",
        description: "Clean push-to-open drawers with concealed subwoofer housing and hidden wire ducting.",
      },
      {
        id: "tv-3",
        url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80",
        title: "Acoustic Slat Wood Media Feature Wall",
        location: "Model Town, Ludhiana",
        timber: "Smoked White Oak Veneer",
        description: "Floor-to-ceiling slatted sound dampening wall with recessed TV niche and ambient backlighting.",
      },
      {
        id: "tv-4",
        url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
        title: "Japandi Clean-Line Entertainment Unit",
        location: "BRS Nagar, Ludhiana",
        timber: "European White Oak & Matte PU",
        description: "Asymmetrical open display shelving with integrated soundbar recess.",
      },
      {
        id: "tv-5",
        url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
        title: "Marble & Fluted Wood Luxury Console",
        location: "Pakhowal Road, Ludhiana",
        timber: "Solid Teak & Imported Calacatta",
        description: "Combination of natural stone backdrop with hand-carved teak fluted lower drawers.",
      },
    ],
  },
  {
    id: "wardrobes",
    title: "Walk-in Dressing Suites & Wardrobes",
    category: "Wardrobes",
    subtitle: "Master Bedroom Storage",
    coverImage: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80",
    photoCount: 5,
    description: "Tinted fluted glass doors, synchronized sliding rails, motion-sensor backlit velvet jewelry drawers, and integrated dehumidifiers.",
    photos: [
      {
        id: "ward-1",
        url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
        title: "Bronze Fluted Glass Walk-In Wardrobe",
        location: "Gurdev Nagar, Ludhiana",
        timber: "European White Oak & Bronze Glass",
        description: "Floor-to-ceiling synchronized sliding track with internal warm edge lighting.",
      },
      {
        id: "ward-2",
        url: "https://images.unsplash.com/photo-1558997519-83ea9252def6?auto=format&fit=crop&w=1200&q=80",
        title: "Open Architectural Dressing Suite",
        location: "Model Town Ext., Ludhiana",
        timber: "American Walnut & Matte Black Hardware",
        description: "Custom valet rods, illuminated shoe display shelves, and soft-close pullouts.",
      },
      {
        id: "ward-3",
        url: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
        title: "Velvet Accessory Island & Wardrobe Unit",
        location: "Civil Lines, Ludhiana",
        timber: "Solid Teak & Microfiber Velvet",
        description: "Center island with glass top viewing for watches, belts, and bespoke jewelry trays.",
      },
      {
        id: "ward-4",
        url: "https://images.unsplash.com/photo-1540518614846-7ede433c4550?auto=format&fit=crop&w=1200&q=80",
        title: "Floor-to-Ceiling Seamless Oak Wardrobe",
        location: "South City, Ludhiana",
        timber: "Natural White Oak Veneer",
        description: "Handleless 45-degree bevel edge doors with integrated dehumidifier vents.",
      },
      {
        id: "ward-5",
        url: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80",
        title: "Tinted Mirror & Wood Built-in Closet",
        location: "Ferozepur Road, Ludhiana",
        timber: "BWP Marine Ply & Rose Gold Glass",
        description: "Dual-tone sliding wardrobe engineered for maximum vertical storage efficiency.",
      },
    ],
  },
  {
    id: "kitchens",
    title: "Bespoke Modular Kitchens",
    category: "Kitchens",
    subtitle: "Waterproof Culinary Workstations",
    coverImage: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=80",
    photoCount: 5,
    description: "100% boiling waterproof Marine ply, anti-fingerprint nano-matte acrylics, quartz waterfall islands, and tandem pantry pullouts.",
    photos: [
      {
        id: "kitch-1",
        url: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
        title: "Dual-Tone Walnut & Matte Kitchen",
        location: "Sarabha Nagar, Ludhiana",
        timber: "Waterproof BWP Marine Ply & Walnut",
        description: "Waterfall quartz central island with tandem pantry pullouts and Blum soft-close glides.",
      },
      {
        id: "kitch-2",
        url: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80",
        title: "Minimalist White & Oak Island Kitchen",
        location: "Civil Lines, Ludhiana",
        timber: "European White Oak & Quartz",
        description: "Seamless concealed handle profile with integrated spice pullout and appliance garage.",
      },
      {
        id: "kitch-3",
        url: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80",
        title: "Fluted Oak Pantry & Bar Unit",
        location: "Model Town, Ludhiana",
        timber: "Solid Oak & Toughened Glass",
        description: "Custom built-in bar unit with automated internal LED sensor lighting.",
      },
      {
        id: "kitch-4",
        url: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=1200&q=80",
        title: "Matte Black & Teak Modern Kitchen",
        location: "Pakhowal Road, Ludhiana",
        timber: "BWP Marine Ply & Anti-Scratch Acrylic",
        description: "High-density moisture-sealed cabinetry with hydraulic bi-fold lift-up wall units.",
      },
      {
        id: "kitch-5",
        url: "https://images.unsplash.com/photo-1565183997392-2f6f122e5912?auto=format&fit=crop&w=1200&q=80",
        title: "Contemporary Open Kitchen with Breakfast Counter",
        location: "BRS Nagar, Ludhiana",
        timber: "Natural Burma Teak Veneer",
        description: "Continuous grain alignment across all drawer faces with nano-coated surface protection.",
      },
    ],
  },
  {
    id: "bedrooms",
    title: "Solid Teak Beds & Floating Nightstands",
    category: "Bedrooms",
    subtitle: "Platform Master Suites",
    coverImage: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80",
    photoCount: 5,
    description: "Zero-squeak solid wood frame with silent gas-lift pneumatic storage, cantilever floating nightstands, and integrated wireless charging docks.",
    photos: [
      {
        id: "bed-1",
        url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
        title: "Solid Burma Teak Platform Bed",
        location: "BRS Nagar, Ludhiana",
        timber: "100% Solid Burma Teak",
        description: "Low-profile frame with cantilevered floating side tables and hardwax oil finish.",
      },
      {
        id: "bed-2",
        url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
        title: "Acoustic Slatted Headboard Master Suite",
        location: "Civil Lines, Ludhiana",
        timber: "European White Oak & Fluted Slats",
        description: "Wall-spanning fluted wood back panel with embedded warm reading spotlights and Qi chargers.",
      },
      {
        id: "bed-3",
        url: "https://images.unsplash.com/photo-1540518614846-7ede433c4550?auto=format&fit=crop&w=1200&q=80",
        title: "Hydraulic Storage King Bed",
        location: "Model Town, Ludhiana",
        timber: "HDHMR & Burma Teak Trim",
        description: "Heavy-duty German gas piston lift for effortless under-bed storage access.",
      },
      {
        id: "bed-4",
        url: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80",
        title: "Japandi Minimalist Platform Frame",
        location: "Sarabha Nagar, Ludhiana",
        timber: "European White Oak",
        description: "Mortise and tenon interlocked corners with soft round chamfered edges.",
      },
      {
        id: "bed-5",
        url: "https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&w=1200&q=80",
        title: "Floating Bed Frame with Underglow LED",
        location: "South City, Ludhiana",
        timber: "Solid Teak & Concealed Steel Base",
        description: "Cantilevered illusion floating bed with automated motion-sensor floor ambient light.",
      },
    ],
  },
  {
    id: "furniture",
    title: "Live-Edge Dining & Heirloom Furniture",
    category: "Furniture",
    subtitle: "Custom Handcrafted Tables",
    coverImage: "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=1000&q=80",
    photoCount: 5,
    description: "Single-slab live edge Indian Rosewood (Sheesham) and Walnut with butterfly key inlays, hand-buffed organic oil finish, and powder-coated steel bases.",
    photos: [
      {
        id: "tab-1",
        url: "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=1200&q=80",
        title: "Single-Slab Live-Edge Rosewood Dining Table",
        location: "Pakhowal Road, Ludhiana",
        timber: "Solid Indian Rosewood (Sheesham)",
        description: "Continuous natural bark contour with hand-chiseled butterfly key inlays and satin oil buffing.",
      },
      {
        id: "tab-2",
        url: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80",
        title: "10-Seater Solid White Oak Dining Table",
        location: "Civil Lines, Ludhiana",
        timber: "European White Oak & Black Steel",
        description: "Seamless bookmatched oak planks treated with waterproof nano-ceramic protective coat.",
      },
      {
        id: "tab-3",
        url: "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=1200&q=80",
        title: "Live-Edge Coffee Table & Bench Set",
        location: "Gurdev Nagar, Ludhiana",
        timber: "Solid Teak Root Slab",
        description: "Organic tree-trunk cross section preserved with ultra-clear resin and natural wax.",
      },
      {
        id: "tab-4",
        url: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1200&q=80",
        title: "Handcrafted Artisan Dining Chairs",
        location: "Model Town, Ludhiana",
        timber: "Solid Burma Teak & Leather",
        description: "Ergonomically shaped backrests crafted from single curved timber sections.",
      },
      {
        id: "tab-5",
        url: "https://images.unsplash.com/photo-1532372576444-dda954194ad0?auto=format&fit=crop&w=1200&q=80",
        title: "Bespoke Console Table & Entryway Credenza",
        location: "South City, Ludhiana",
        timber: "American Walnut & Brushed Brass",
        description: "Fluted drawer fronts with custom brass hand-pulls and soft-close glides.",
      },
    ],
  },
  {
    id: "offices",
    title: "Executive Study & Library Suites",
    category: "Offices",
    subtitle: "Ergonomic Workstations",
    coverImage: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1000&q=80",
    photoCount: 5,
    description: "Floating live-edge executive desks, floor-to-ceiling architectural bookcases with ladder, concealed server drawers, and wireless fast charging.",
    photos: [
      {
        id: "off-1",
        url: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
        title: "Floating Rosewood Executive Desk",
        location: "Sarabha Nagar, Ludhiana",
        timber: "Indian Rosewood & Steel Ties",
        description: "Embedded Qi wireless charger beneath the wood surface with concealed cable routing spine.",
      },
      {
        id: "off-2",
        url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80",
        title: "Architectural Library & Bookstack Wall",
        location: "Civil Lines, Ludhiana",
        timber: "Solid White Oak & Brass Rails",
        description: "Floor-to-ceiling custom shelving with rolling library ladder and backlit cubbies.",
      },
      {
        id: "off-3",
        url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
        title: "CEO Office Conference & Workstation Suite",
        location: "Ferozepur Road, Ludhiana",
        timber: "Burma Teak & Leather Inlays",
        description: "Bespoke executive table with motorized hidden pop-up power modules and credenza.",
      },
      {
        id: "off-4",
        url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
        title: "Minimalist Home Study Alcove",
        location: "Model Town Ext., Ludhiana",
        timber: "American Walnut & Matte PU",
        description: "Space-efficient cantilever desk with integrated acoustic felt backing and task lighting.",
      },
      {
        id: "off-5",
        url: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
        title: "Live-Edge Credenza & Trophy Display",
        location: "BRS Nagar, Ludhiana",
        timber: "Solid Sheesham & Tempered Glass",
        description: "Concealed printer & server compartment with soft-closing dovetail drawers.",
      },
    ],
  },
]

export const Portfolio: React.FC = () => {
  const [activeAlbum, setActiveAlbum] = useState<PortfolioAlbum | null>(null)
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number>(0)
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false)
  const [selectedCategory, setSelectedCategory] = useState<string>("All")

  const openAlbum = (album: PortfolioAlbum) => {
    setActiveAlbum(album)
    setSelectedPhotoIndex(0)
    setMobileDrawerOpen(false)
  }

  const nextPhoto = () => {
    if (!activeAlbum) return
    setSelectedPhotoIndex((prev) => (prev + 1) % activeAlbum.photos.length)
  }

  const prevPhoto = () => {
    if (!activeAlbum) return
    setSelectedPhotoIndex((prev) => (prev - 1 + activeAlbum.photos.length) % activeAlbum.photos.length)
  }

  const filteredAlbums = selectedCategory === "All"
    ? PORTFOLIO_ALBUMS
    : PORTFOLIO_ALBUMS.filter((a) => a.category === selectedCategory)

  return (
    <section id="work" className="py-24 bg-[#faf8f5] text-stone-900 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-amber-200/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <ScrollFadeIn direction="up" distance={25} className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-900/5 border border-amber-900/15 text-amber-900 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Masterpiece Albums & Galleries</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-stone-900 mb-4">
            Curated Photo Albums of <span className="text-amber-700">Completed Work</span>
          </h2>
          <p className="text-stone-600 text-base md:text-lg">
            Click on any album card below to open the complete photo gallery of bespoke projects handcrafted across Ludhiana.
          </p>
        </ScrollFadeIn>

        {/* MOBILE VIEW ONLY: Albums are hidden by default and opened via this interactive button card */}
        <div className="block md:hidden mb-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-6 border border-stone-200/90 shadow-xl overflow-hidden relative"
          >
            {/* Collage preview of albums */}
            <div className="grid grid-cols-3 gap-2 mb-4 rounded-2xl overflow-hidden aspect-[16/7] bg-stone-900">
              {PORTFOLIO_ALBUMS.slice(0, 3).map((alb, idx) => (
                <div key={idx} className="relative h-full overflow-hidden">
                  <img
                    src={alb.coverImage}
                    alt={alb.title}
                    className="w-full h-full object-cover opacity-85"
                  />
                  <div className="absolute inset-0 bg-stone-950/40" />
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
                <Images className="w-3.5 h-3.5" />
                <span>6 Masterpiece Collections</span>
              </span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                24+ High-Res Photos
              </span>
            </div>

            <h3 className="text-xl font-bold font-display text-stone-900 mb-2">
              Explore Our Custom Woodwork Albums
            </h3>
            <p className="text-xs text-stone-600 mb-5 leading-relaxed">
              Select from TV consoles, walk-in wardrobes, modular kitchens, artisan beds, and live-edge dining suites.
            </p>

            {/* Mobile Open Albums Button */}
            <button
              onClick={() => setMobileDrawerOpen(true)}
              className="w-full py-4 px-5 rounded-2xl bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 hover:from-amber-950 hover:to-stone-900 text-amber-300 font-bold text-sm shadow-xl flex items-center justify-center gap-3 active:scale-[0.98] transition-all cursor-pointer"
            >
              <FolderOpen className="w-4 h-4 text-amber-400" />
              <span>Open & Select Album to View</span>
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </button>
          </motion.div>
        </div>

        {/* MOBILE ALBUM SELECTOR DRAWER / MODAL */}
        <AnimatePresence>
          {mobileDrawerOpen && (
            <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-stone-950/80 backdrop-blur-sm md:hidden">
              <motion.div
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 100 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="bg-white rounded-t-3xl sm:rounded-3xl border border-stone-200 w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden"
              >
                {/* Drawer Header */}
                <div className="px-5 py-4 border-b border-stone-200 flex items-center justify-between bg-stone-50 shrink-0">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-stone-900 text-amber-400 flex items-center justify-center">
                      <FolderOpen className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold font-display text-stone-900 text-base">Select Album Category</h4>
                      <div className="text-[11px] text-stone-500">Tap any album below to view full photos</div>
                    </div>
                  </div>
                  <button
                    onClick={() => setMobileDrawerOpen(false)}
                    className="w-8 h-8 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-700 flex items-center justify-center transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Category Pills Filter */}
                <div className="px-4 py-3 bg-stone-100/70 border-b border-stone-200 overflow-x-auto flex items-center gap-1.5 shrink-0 no-scrollbar">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                        selectedCategory === cat
                          ? "bg-stone-900 text-amber-300 shadow-sm"
                          : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-50"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Mobile Album Cards List */}
                <div className="p-4 overflow-y-auto space-y-3.5 flex-1">
                  {filteredAlbums.map((album) => (
                    <div
                      key={album.id}
                      onClick={() => openAlbum(album)}
                      className="bg-stone-50 hover:bg-amber-50/50 rounded-2xl p-3 border border-stone-200/90 shadow-sm active:scale-[0.99] transition-all flex items-center gap-3.5 cursor-pointer"
                    >
                      {/* Album Thumbnail */}
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-stone-900 shrink-0 border border-stone-200">
                        <img
                          src={album.coverImage}
                          alt={album.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-1 right-1 bg-stone-950/80 text-amber-300 text-[9px] font-bold px-1.5 py-0.5 rounded">
                          {album.photoCount}P
                        </div>
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] uppercase font-bold text-amber-800 tracking-wider block truncate">
                          {album.category}
                        </span>
                        <h5 className="font-bold font-display text-stone-900 text-sm truncate">
                          {album.title}
                        </h5>
                        <p className="text-[11px] text-stone-500 line-clamp-1 mt-0.5">
                          {album.description}
                        </p>
                        <div className="flex items-center gap-1 text-[11px] font-bold text-amber-900 mt-1">
                          <span>View {album.photoCount} Photos</span>
                          <ArrowRight className="w-3 h-3" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Drawer Footer */}
                <div className="p-3 bg-stone-50 border-t border-stone-200 text-center shrink-0">
                  <button
                    onClick={() => setMobileDrawerOpen(false)}
                    className="w-full py-2.5 rounded-xl bg-stone-200 text-stone-800 text-xs font-bold"
                  >
                    Close Selector
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* DESKTOP & TABLET ALBUM CARDS GRID (Hidden on mobile) */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PORTFOLIO_ALBUMS.map((album) => (
            <motion.div
              key={album.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              onClick={() => openAlbum(album)}
              className="group bg-white rounded-3xl overflow-hidden border border-stone-200/80 shadow-lg hover:shadow-2xl hover:border-amber-700/40 transition-all duration-300 cursor-pointer flex flex-col justify-between relative"
            >
              <div>
                {/* Album Cover & Stack Effect */}
                <div className="relative aspect-[16/11] overflow-hidden bg-stone-900">
                  <img
                    src={album.coverImage}
                    alt={album.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent opacity-90" />

                  {/* Album Photo Count Badge */}
                  <div className="absolute top-4 left-4 bg-stone-950/85 backdrop-blur-md text-amber-300 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-md border border-amber-500/30">
                    <Images className="w-3.5 h-3.5" />
                    <span>{album.photoCount} Photos in Album</span>
                  </div>

                  {/* Hover Quick View Pill */}
                  <div className="absolute top-4 right-4 bg-white/95 text-stone-900 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all shadow-lg transform translate-y-1 group-hover:translate-y-0">
                    <Eye className="w-4 h-4 text-amber-800" />
                  </div>

                  {/* Album Subtitle on Image */}
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider block">
                      {album.category} Collection
                    </span>
                    <h4 className="text-lg font-bold font-display text-white mt-0.5 leading-tight">
                      {album.title}
                    </h4>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <p className="text-stone-600 text-xs leading-relaxed line-clamp-2 mb-4">
                    {album.description}
                  </p>

                  {/* Small Thumbnails Preview Row */}
                  <div className="grid grid-cols-4 gap-2 pt-2 border-t border-stone-100">
                    {album.photos.slice(1, 5).map((photo, i) => (
                      <div key={i} className="aspect-square rounded-lg overflow-hidden bg-stone-100 border border-stone-200">
                        <img
                          src={photo.url}
                          alt={photo.title}
                          className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Button */}
              <div className="px-6 pb-6 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-amber-800 group-hover:text-amber-900">
                <span className="flex items-center gap-1.5">
                  <Images className="w-4 h-4" />
                  <span>Open Album Gallery</span>
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Album Gallery Modal */}
        <AnimatePresence>
          {activeAlbum && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-stone-950/85 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 20 }}
                className="bg-white rounded-3xl border border-stone-200 max-w-5xl w-full max-h-[92vh] flex flex-col shadow-2xl relative overflow-hidden"
              >
                {/* Modal Top Header Bar */}
                <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between bg-stone-50/90 shrink-0">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-stone-900 text-amber-400 flex items-center justify-center shadow-md">
                      <Images className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold font-display text-stone-900 leading-tight">
                        {activeAlbum.title}
                      </h3>
                      <div className="text-xs text-stone-500 font-medium">
                        Showing Photo {selectedPhotoIndex + 1} of {activeAlbum.photos.length}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveAlbum(null)}
                    className="w-10 h-10 rounded-full bg-white hover:bg-stone-200 text-stone-700 hover:text-stone-950 border border-stone-300 shadow-sm flex items-center justify-center transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Main Content (Split: Main Lightbox Image + Details) */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
                  
                  {/* Large Photo Stage with Prev/Next Controls */}
                  <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden bg-stone-950 shadow-xl border border-stone-800">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeAlbum.photos[selectedPhotoIndex].id}
                        src={activeAlbum.photos[selectedPhotoIndex].url}
                        alt={activeAlbum.photos[selectedPhotoIndex].title}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="w-full h-full object-cover"
                      />
                    </AnimatePresence>

                    {/* Navigation Arrows */}
                    <button
                      onClick={prevPhoto}
                      className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-stone-950/70 hover:bg-stone-900 text-white backdrop-blur-md border border-stone-700 shadow-lg flex items-center justify-center transition-all hover:scale-110"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button
                      onClick={nextPhoto}
                      className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-stone-950/70 hover:bg-stone-900 text-white backdrop-blur-md border border-stone-700 shadow-lg flex items-center justify-center transition-all hover:scale-110"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>

                    {/* Bottom Caption Overlay */}
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-stone-950/90 via-stone-950/50 to-transparent p-4 sm:p-6 text-white">
                      <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 mb-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{activeAlbum.photos[selectedPhotoIndex].location}</span>
                      </div>
                      <h4 className="text-lg sm:text-xl font-bold font-display">
                        {activeAlbum.photos[selectedPhotoIndex].title}
                      </h4>
                      <p className="text-xs sm:text-sm text-stone-300 mt-1 max-w-2xl leading-relaxed">
                        {activeAlbum.photos[selectedPhotoIndex].description}
                      </p>
                    </div>
                  </div>

                  {/* Thumbnail Selector Strip (Click to Switch Photo) */}
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-stone-700 mb-2.5 flex items-center justify-between">
                      <span>Click to View Photos in this Album ({activeAlbum.photos.length})</span>
                      <span className="text-stone-400 font-normal">Use arrow keys or click thumbnail</span>
                    </div>

                    <div className="grid grid-cols-5 gap-2.5 sm:gap-3">
                      {activeAlbum.photos.map((photo, index) => {
                        const isSelected = selectedPhotoIndex === index
                        return (
                          <div
                            key={photo.id}
                            onClick={() => setSelectedPhotoIndex(index)}
                            className={`aspect-[4/3] rounded-xl overflow-hidden cursor-pointer border-2 transition-all relative ${
                              isSelected
                                ? "border-amber-600 ring-2 ring-amber-600/30 scale-105 shadow-md"
                                : "border-stone-200 hover:border-stone-400 opacity-70 hover:opacity-100"
                            }`}
                          >
                            <img
                              src={photo.url}
                              alt={photo.title}
                              className="w-full h-full object-cover"
                            />
                            {isSelected && (
                              <div className="absolute inset-0 bg-amber-900/20 border border-amber-500/50" />
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Timber & Workshop Specs Card */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-stone-50 border border-stone-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="text-xs space-y-1">
                      <div className="text-stone-500 font-medium">Timber Spec for this Piece:</div>
                      <div className="font-bold text-stone-900 text-sm">
                        {activeAlbum.photos[selectedPhotoIndex].timber}
                      </div>
                      <div className="text-stone-600 text-[11px]">
                        ✓ 100% Solid Seasoned Wood • Hand-rubbed PU Finish • Custom mm-fit
                      </div>
                    </div>

                    <a
                      href="#inquiry"
                      onClick={() => setActiveAlbum(null)}
                      className="px-6 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-amber-300 font-bold text-xs shadow-md transition-all hover:scale-105 whitespace-nowrap"
                    >
                      Request Similar Custom Build
                    </a>
                  </div>

                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  )
}

export default Portfolio