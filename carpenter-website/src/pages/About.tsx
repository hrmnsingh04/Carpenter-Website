import PageHeader from "../components/ui/PageHeader"
import SectionHeading from "../components/ui/SectionHeading"
import WoodImage from "../components/ui/WoodImage"
import TestimonialList from "../components/sections/TestimonialList"
import CtaBanner from "../components/sections/CtaBanner"
import { SITE } from "../data/site"
import { SERVICES } from "../data/services"
import { TESTIMONIALS } from "../data/testimonials"

export default function About() {
  return (
    <>
      <PageHeader title="About us" subtitle="Craftsmanship built over years, one piece at a time." />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="mx-auto w-full max-w-sm">
            <div className="aspect-square overflow-hidden rounded-t-[10rem] rounded-b-2xl border-8 border-parchment shadow-card">
              <WoodImage alt="Portrait of our master carpenter" label="Add carpenter portrait" />
            </div>
          </div>

          <div>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">Built by hand. Designed for you.</h2>
            <p className="mt-6 text-lg text-stone">
              Every piece we create tells a story &mdash; of the wood, the design, and the life it will serve. We blend
              traditional carpentry techniques with modern design to make furniture that is not just functional, but
              transformative.
            </p>
            <p className="mt-4 text-lg text-stone">
              Our workshop has been creating bespoke furniture for over 15 years. Each piece is handcrafted with an
              attention to detail that mass-produced furniture simply can&rsquo;t match.
            </p>
            <p className="mt-4 text-lg text-stone">
              We believe furniture should be made to fit your life, not the other way around. From the first
              consultation to the final polish, we work closely with you so every detail reflects your style and needs.
            </p>

            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-line pt-8">
              {SITE.stats.map((s) => (
                <div key={s.label}>
                  <dd className="font-display text-3xl font-semibold text-walnut">{s.value}</dd>
                  <dt className="mt-1 text-sm text-stone">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-parchment/60">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading eyebrow="What we do" title="Our specialities" />
          <ul className="flex flex-wrap gap-3">
            {SERVICES.map((s) => (
              <li key={s.id} className="rounded-full border border-line bg-white/70 px-5 py-2 text-sm font-medium text-walnut">
                {s.title}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <SectionHeading eyebrow="Kind words" title="What our customers say" />
        <TestimonialList items={TESTIMONIALS} />
      </section>

      <CtaBanner />
    </>
  )
}
