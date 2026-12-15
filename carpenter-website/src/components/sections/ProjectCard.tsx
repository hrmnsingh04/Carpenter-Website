import { MapPin } from "lucide-react"
import WoodImage from "../ui/WoodImage"
import type { Project } from "../../data/projects"

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-line bg-white/60 transition-shadow duration-300 hover:shadow-card">
      <div className="aspect-[4/3] overflow-hidden">
        <WoodImage
          src={project.image}
          alt={project.name}
          className="transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="font-semibold tracking-wide text-ember uppercase">{project.category}</span>
          <span className="flex items-center gap-1 text-stone">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {project.location}
          </span>
        </div>
        <h3 className="mt-2 font-display text-xl font-semibold">{project.name}</h3>
        <p className="mt-2 text-sm text-stone">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.materials.map((m) => (
            <li key={m} className="rounded-full bg-parchment px-3 py-1 text-xs text-walnut">
              {m}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
