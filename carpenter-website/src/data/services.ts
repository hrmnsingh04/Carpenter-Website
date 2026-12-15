import {
  Armchair,
  ChefHat,
  Shirt,
  Tv,
  BedDouble,
  Briefcase,
  Archive,
  Axe,
  type LucideIcon,
} from "lucide-react"

export interface Service {
  id: string
  title: string
  description: string
  icon: LucideIcon
}

export const SERVICES: Service[] = [
  { id: "furniture", title: "Custom Furniture", description: "Dining tables, bookshelves, sofas and more, built to your exact size and style.", icon: Armchair },
  { id: "kitchens", title: "Modular Kitchens", description: "Smart storage, durable finishes and layouts planned around how you actually cook.", icon: ChefHat },
  { id: "wardrobes", title: "Wardrobes", description: "Built-in and freestanding wardrobes with sliding doors and custom organisers.", icon: Shirt },
  { id: "tv-units", title: "TV Units", description: "Wall units with hidden cable management and storage that suits your living room.", icon: Tv },
  { id: "bedroom", title: "Bedroom Furniture", description: "Beds, nightstands and dressers made as a matching set, or one piece at a time.", icon: BedDouble },
  { id: "office", title: "Office Furniture", description: "Desks and storage for home offices and workspaces, made for comfort and focus.", icon: Briefcase },
  { id: "storage", title: "Storage Solutions", description: "Built-in cabinets, shelving and organisation systems for any room.", icon: Archive },
  { id: "woodwork", title: "Custom Woodwork", description: "Wall panels, partitions and decorative details that finish a space.", icon: Axe },
]
