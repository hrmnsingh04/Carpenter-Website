import { Star } from "lucide-react"

export default function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 text-honey" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className="h-4 w-4" fill={n <= Math.round(rating) ? "currentColor" : "none"} aria-hidden="true" />
      ))}
    </div>
  )
}
