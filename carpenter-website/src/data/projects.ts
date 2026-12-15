export interface Project {
  id: string
  name: string
  category: string
  location: string
  description: string
  materials: string[]
  /** Path to a photo in /public, e.g. "/images/walnut-tv-unit.jpg". Leave undefined to show a placeholder. */
  image?: string
}

export const PROJECT_CATEGORIES = ["All", "Kitchens", "Wardrobes", "TV Units", "Bedrooms", "Furniture", "Offices"]

export const PROJECTS: Project[] = [
  { id: "1", name: "Modern Walnut TV Unit", category: "TV Units", location: "Mumbai", description: "Floating walnut cabinets with hidden storage for a contemporary living room.", materials: ["Solid walnut", "Floating shelves", "Warm LED lighting"] },
  { id: "2", name: "Scandinavian Wardrobe", category: "Wardrobes", location: "Delhi", description: "Light, minimal wardrobe with built-in lighting and smart internal storage.", materials: ["Light oak", "Built-in lighting", "Glass panels"] },
  { id: "3", name: "Contemporary Kitchen", category: "Kitchens", location: "Bangalore", description: "Natural oak finishes, quartz counters and a layout planned around the cook.", materials: ["Natural oak", "Quartz counters", "Steel appliances"] },
  { id: "4", name: "Master Bedroom Set", category: "Bedrooms", location: "Chennai", description: "Bed, nightstands and dresser in warm wood with soft-close drawers.", materials: ["Teak wood", "Walnut finish", "Soft-close drawers"] },
  { id: "5", name: "Home Office Desk", category: "Offices", location: "Pune", description: "A sturdy desk with integrated storage and tidy cable management.", materials: ["Mango wood", "Cable management", "Adjustable height"] },
  { id: "6", name: "Live-Edge Dining Table", category: "Furniture", location: "Kolkata", description: "A ten-seat dining table with a live-edge walnut top and iron base.", materials: ["Live-edge walnut", "Iron base", "Hand-rubbed finish"] },
]
