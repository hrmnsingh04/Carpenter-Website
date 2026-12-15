import Reveal from "../ui/Reveal"
import type { Service } from "../../data/services"

export default function ServicesGrid({ services }: { services: Service[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {services.map((service, i) => (
        <li key={service.id}>
          <Reveal delay={(i % 4) * 0.07} className="h-full">
            <article className="group h-full rounded-2xl border border-line bg-white/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-honey hover:shadow-card">
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-parchment text-walnut transition-colors group-hover:bg-honey group-hover:text-bark">
                <service.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-semibold">{service.title}</h3>
              <p className="mt-2 text-sm text-stone">{service.description}</p>
            </article>
          </Reveal>
        </li>
      ))}
    </ul>
  )
}
