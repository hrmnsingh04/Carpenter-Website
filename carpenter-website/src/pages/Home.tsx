import Hero from "../components/sections/Hero"
import ServicesGrid from "../components/sections/ServicesGrid"
import ProjectCard from "../components/sections/ProjectCard"
import ProcessSteps from "../components/sections/ProcessSteps"
import Finishes from "../components/sections/Finishes"
import TestimonialList from "../components/sections/TestimonialList"
import CtaBanner from "../components/sections/CtaBanner"
import SectionHeading from "../components/ui/SectionHeading"
import ButtonLink from "../components/ui/ButtonLink"
import { SERVICES } from "../data/services"
import { PROJECTS } from "../data/projects"
import { TESTIMONIALS } from "../data/testimonials"

export default function Home() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <SectionHeading
          eyebrow="What we make"
          title="Furniture made to fit your life"
          intro="From a single bookshelf to a full kitchen, every piece is designed around your space and built to last."
        />
        <ServicesGrid services={SERVICES.slice(0, 4)} />
        <div className="mt-10">
          <ButtonLink to="/services" variant="outline">All services</ButtonLink>
        </div>
      </section>

      <section className="bg-parchment/60">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
          <SectionHeading eyebrow="Recent projects" title="Pieces we're proud of" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.slice(0, 3).map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
          <div className="mt-10">
            <ButtonLink to="/work" variant="outline">See all projects</ButtonLink>
          </div>
        </div>
      </section>

      <section className="bg-bark">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
          <SectionHeading eyebrow="How it works" title="From first chat to final fitting" light />
          <ProcessSteps />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <SectionHeading eyebrow="Finishes" title="Choose your finish" intro="Pick the tone and sheen that suits your home. We'll bring samples to your consultation." />
        <Finishes />
      </section>

      <section className="bg-parchment/60">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
          <SectionHeading eyebrow="Kind words" title="What our customers say" />
          <TestimonialList items={TESTIMONIALS.slice(0, 3)} />
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
