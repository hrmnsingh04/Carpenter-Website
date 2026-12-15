import { motion } from "framer-motion"
import { useLocation } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import ButtonLink from "../ui/ButtonLink"
import WoodImage from "../ui/WoodImage"
import { SITE } from "../../data/site"
import { EASE } from "../../lib/motion"

export default function Hero() {
  // On the very first page load, wait for the opening splash to lift before animating in.
  const { key } = useLocation()
  const delay = key === "default" ? 1.9 : 0

  return (
    <section className="paper relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 sm:py-24 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 28, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1, delay, ease: EASE }}>
          <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-ember uppercase">Handcrafted in Bangalore</p>
          <h1 className="font-display text-4xl font-semibold text-bark sm:text-5xl lg:text-6xl">
            Furniture with <span className="text-ember italic">grain</span>, character and a story.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-stone">
            We design and build solid-wood kitchens, wardrobes, TV units and more — made by hand to fit your home and
            the way you live in it.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink to="/contact">
              Get a free quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink to="/work" variant="outline">
              See our work
            </ButtonLink>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-8">
            {SITE.stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-semibold text-walnut">{s.value}</dd>
                <p className="mt-1 text-xs text-stone">{s.label}</p>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.1, delay: delay + 0.15, ease: EASE }}
        >
          <div className="aspect-[4/5] overflow-hidden rounded-t-[8rem] rounded-b-2xl border-8 border-parchment shadow-card">
            {/* Replace with a real workshop/finished-piece photo: <WoodImage src="/images/hero.jpg" ... /> */}
            <WoodImage alt="A handcrafted solid-wood furniture piece in our workshop" label="Add your hero photo" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
