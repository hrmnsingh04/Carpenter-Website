import { useState } from "react"
import ProjectCard from "./ProjectCard"
import { PROJECTS, PROJECT_CATEGORIES } from "../../data/projects"
import { cn } from "../../lib/utils"

export default function PortfolioGrid() {
  const [category, setCategory] = useState("All")
  const visible = category === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === category)

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        {PROJECT_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            aria-pressed={category === c}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              category === c
                ? "border-walnut bg-walnut text-cream"
                : "border-line text-bark hover:border-walnut hover:text-walnut"
            )}
          >
            {c}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="text-stone">No projects in this category yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      )}
    </div>
  )
}
