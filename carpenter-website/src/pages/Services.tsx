import PageHeader from "../components/ui/PageHeader"
import SectionHeading from "../components/ui/SectionHeading"
import ServicesGrid from "../components/sections/ServicesGrid"
import ProcessSteps from "../components/sections/ProcessSteps"
import Finishes from "../components/sections/Finishes"
import CtaBanner from "../components/sections/CtaBanner"
import { SERVICES } from "../data/services"

export default function Services() {
  return (
    <>
      <PageHeader title="Our services" subtitle="Everything we build is made to measure, from a single shelf to a whole home." />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <ServicesGrid services={SERVICES} />
      </section>

      <section className="bg-bark">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading eyebrow="How it works" title="A simple, clear process" light />
          <ProcessSteps />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <SectionHeading eyebrow="Materials" title="Choose your finish" intro="Every finish is hand-applied. We'll bring samples so you can see them in your own light." />
        <Finishes />
      </section>

      <CtaBanner />
    </>
  )
}
