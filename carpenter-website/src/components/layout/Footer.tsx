import { Link } from "react-router-dom"
import { MapPin, Phone, MessageCircle, Clock } from "lucide-react"
import { NAV_ITEMS, SITE, mapsUrl, whatsappUrl } from "../../data/site"
import { SERVICES } from "../../data/services"

export default function Footer() {
  return (
    <footer className="bg-bark text-cream/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl font-semibold text-cream">
            Craft <span className="text-honey">&amp;</span> Grain
          </p>
          <p className="mt-3 text-sm leading-relaxed">{SITE.tagline}. Solid wood, honest joinery, made to fit your home.</p>
          {SITE.socials.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-4 text-sm">
              {SITE.socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} className="hover:text-honey" target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Footer">
          <h3 className="font-display text-lg text-cream">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="transition-colors hover:text-honey">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-display text-lg text-cream">What we make</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {SERVICES.slice(0, 5).map((s) => (
              <li key={s.id}>
                <Link to="/services" className="transition-colors hover:text-honey">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg text-cream">Visit & contact</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-honey" aria-hidden="true" />
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-honey">
                {SITE.address}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-honey" aria-hidden="true" />
              {SITE.hours}
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-honey" aria-hidden="true" />
              <a href={SITE.phoneHref} className="hover:text-honey">
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-honey" aria-hidden="true" />
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-honey">
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10 py-6 text-center text-xs text-cream/60">
        © {new Date().getFullYear()} {SITE.name}. All rights reserved.
      </div>
    </footer>
  )
}
