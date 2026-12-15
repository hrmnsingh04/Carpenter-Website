export interface Testimonial {
  id: string
  name: string
  project: string
  rating: number
  review: string
}

// Placeholder reviews from the original site — replace with real customer feedback.
export const TESTIMONIALS: Testimonial[] = [
  { id: "1", name: "Priya Sharma", project: "Custom Walnut Wardrobe", rating: 5, review: "The craftsmanship is exceptional. Our wardrobe was delivered on time and fits perfectly in our space. The attention to detail is incredible." },
  { id: "2", name: "Rahul Mehta", project: "Modern TV Unit", rating: 5, review: "Fantastic work! The TV unit looks exactly as imagined and the cable management is genius. Everyone who visits asks who made it." },
  { id: "3", name: "Anita Patel", project: "Modular Kitchen", rating: 5, review: "From consultation to installation, the whole process was smooth. Our kitchen is beautiful and incredibly functional. Worth every penny." },
  { id: "4", name: "Vikram Singh", project: "Custom Dining Table", rating: 5, review: "The live-edge walnut table is the centrepiece of our home. People compliment it every time we have guests." },
]
