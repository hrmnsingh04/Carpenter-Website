import Reveal from "../ui/Reveal"
import { FINISHES } from "../../data/finishes"

export default function Finishes() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {FINISHES.map((f, i) => (
        <li key={f.value}>
          <Reveal delay={(i % 3) * 0.07} className="h-full">
            <div className="flex h-full items-center gap-5 rounded-2xl border border-line bg-white/60 p-5">
              <span
                className="h-16 w-16 shrink-0 rounded-full border-4 border-parchment shadow-inner"
                style={{ background: f.swatch }}
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display text-lg font-semibold">{f.label}</h3>
                <p className="mt-1 text-sm text-stone">{f.description}</p>
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  )
}
