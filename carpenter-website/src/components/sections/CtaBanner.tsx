import ButtonLink from "../ui/ButtonLink"
import { SITE, whatsappUrl } from "../../data/site"

export default function CtaBanner() {
  return (
    <section className="wood-grain relative text-cream">
      <div className="absolute inset-0 bg-bark/60" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl px-6 py-20 text-center">
        <h2 className="font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">Let&rsquo;s build something that lasts.</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-cream/85">
          Tell us what you have in mind and we&rsquo;ll get back to you with ideas and a clear quote.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <ButtonLink to="/contact">Request a free quote</ButtonLink>
          <ButtonLink href={whatsappUrl(`Hi ${SITE.name}, I'd like to discuss a project.`)} variant="light">
            Chat on WhatsApp
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
