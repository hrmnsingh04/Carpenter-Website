import PageHeader from "../components/ui/PageHeader"
import PortfolioGrid from "../components/sections/PortfolioGrid"
import CtaBanner from "../components/sections/CtaBanner"

export default function Portfolio() {
  return (
    <>
      <PageHeader title="Our work" subtitle="A selection of kitchens, wardrobes, tables and more, each built for a real home." />
      <section className="mx-auto max-w-6xl px-6 py-20">
        <PortfolioGrid />
      </section>
      <CtaBanner />
    </>
  )
}
