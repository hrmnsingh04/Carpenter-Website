interface PageHeaderProps {
  title: string
  subtitle: string
}

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <header className="wood-grain relative text-cream">
      <div className="absolute inset-0 bg-bark/55" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <h1 className="font-display text-4xl font-semibold sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-cream/85">{subtitle}</p>
      </div>
    </header>
  )
}
