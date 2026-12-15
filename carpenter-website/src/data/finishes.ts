export interface Finish {
  value: string
  label: string
  description: string
  /** CSS background used for the colour swatch */
  swatch: string
}

export const FINISHES: Finish[] = [
  { value: "natural-oak", label: "Natural Oak", description: "Warm, light tone that shows off the natural grain.", swatch: "linear-gradient(135deg,#dcc196,#c29c64)" },
  { value: "walnut", label: "Walnut", description: "Rich dark brown with dramatic grain and real character.", swatch: "linear-gradient(135deg,#6d4a33,#45291a)" },
  { value: "teak", label: "Teak", description: "Golden-brown teak oil finish, naturally durable.", swatch: "linear-gradient(135deg,#b98040,#8f5a24)" },
  { value: "dark-wood", label: "Dark Wood", description: "Deep espresso stain for a bold, grounded look.", swatch: "linear-gradient(135deg,#3b281d,#21140d)" },
  { value: "matte", label: "Matte", description: "Soft, non-reflective finish that highlights texture.", swatch: "linear-gradient(135deg,#a38d73,#85705a)" },
  { value: "glossy", label: "Glossy", description: "High-shine finish that catches the light.", swatch: "linear-gradient(135deg,#d9a35f,#7b4a22 60%,#e8c58f)" },
]
