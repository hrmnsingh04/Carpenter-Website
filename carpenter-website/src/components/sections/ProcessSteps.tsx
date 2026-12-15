import Reveal from "../ui/Reveal"
import { PROCESS_STEPS } from "../../data/process"

export default function ProcessSteps() {
  return (
    <ol className="grid gap-6 md:grid-cols-5">
      {PROCESS_STEPS.map((step, i) => (
        <li key={step.number}>
          <Reveal delay={i * 0.08} className="h-full">
            <div className="h-full rounded-2xl border border-cream/15 bg-cream/5 p-6">
              <span className="font-display text-4xl font-semibold text-honey">{step.number}</span>
              <h3 className="mt-3 font-display text-xl font-semibold text-cream">{step.title}</h3>
              <p className="mt-2 text-sm text-cream/75">{step.description}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  )
}
