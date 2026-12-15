/**
 * Single source of truth for business details.
 * Edit the values here and they update everywhere on the site.
 * (These are the placeholder details from the original site — replace with real ones.)
 */
export const SITE = {
  name: "Craft & Grain",
  tagline: "Custom furniture & interiors, built by hand",
  phoneDisplay: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsappNumber: "919876543210", // country code + number, digits only
  address: "123 Craft Lane, Bangalore",
  hours: "Mon – Sat: 9 AM – 7 PM",
  // Add links like { label: "Instagram", href: "https://instagram.com/yourpage" }
  socials: [] as Array<{ label: string; href: string }>,
  stats: [
    { value: "15+", label: "Years of experience" },
    { value: "300+", label: "Projects completed" },
    { value: "100%", label: "Made to measure" },
  ],
}

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  SITE.address
)}`

export const whatsappUrl = (text?: string) =>
  `https://wa.me/${SITE.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`

export const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Our Work", to: "/work" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
]
