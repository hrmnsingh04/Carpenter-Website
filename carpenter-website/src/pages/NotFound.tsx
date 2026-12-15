import ButtonLink from "../components/ui/ButtonLink"

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-28 text-center">
      <p className="font-display text-7xl font-semibold text-honey">404</p>
      <h1 className="mt-4 font-display text-3xl font-semibold">This page has been sanded away.</h1>
      <p className="mt-3 text-stone">The page you&rsquo;re looking for doesn&rsquo;t exist or has moved.</p>
      <div className="mt-8">
        <ButtonLink to="/">Back to home</ButtonLink>
      </div>
    </section>
  )
}
