import { Quote } from "lucide-react"
import Reveal from "../ui/Reveal"
import Stars from "../ui/Stars"
import type { Testimonial } from "../../data/testimonials"

export default function TestimonialList({ items }: { items: Testimonial[] }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((t, i) => (
        <li key={t.id}>
          <Reveal delay={i * 0.08} className="h-full">
            <figure className="flex h-full flex-col rounded-2xl border border-line bg-white/70 p-6 shadow-card">
              <Quote className="h-8 w-8 text-honey" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 text-stone">{t.review}</blockquote>
              <figcaption className="mt-6 border-t border-line pt-4">
                <Stars rating={t.rating} />
                <p className="mt-2 font-semibold">{t.name}</p>
                <p className="text-sm text-ember">{t.project}</p>
              </figcaption>
            </figure>
          </Reveal>
        </li>
      ))}
    </ul>
  )
}
