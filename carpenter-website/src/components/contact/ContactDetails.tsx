import { MapPin, Clock, Phone, MessageCircle } from "lucide-react"
import { SITE, mapsUrl, whatsappUrl } from "../../data/site"
import WoodImage from "../ui/WoodImage"
import ButtonLink from "../ui/ButtonLink"

const ROW = "flex gap-4"
const ICON = "mt-1 h-5 w-5 shrink-0 text-ember"

export default function ContactDetails() {
  return (
    <aside className="space-y-8">
      <div className="aspect-[16/10] overflow-hidden rounded-2xl border-4 border-parchment shadow-card">
        <WoodImage alt="Our carpentry workshop" label="Workshop photo" />
      </div>

      <div>
        <h2 className="font-display text-2xl font-semibold">Visit the workshop</h2>
        <p className="mt-2 text-stone">Drop by to see our work and talk through your project, by appointment.</p>
      </div>

      <ul className="space-y-5">
        <li className={ROW}>
          <MapPin className={ICON} aria-hidden="true" />
          <div>
            <p className="font-semibold">Workshop address</p>
            <p className="text-stone">{SITE.address}</p>
          </div>
        </li>
        <li className={ROW}>
          <Clock className={ICON} aria-hidden="true" />
          <div>
            <p className="font-semibold">Working hours</p>
            <p className="text-stone">{SITE.hours}</p>
          </div>
        </li>
        <li className={ROW}>
          <Phone className={ICON} aria-hidden="true" />
          <div>
            <p className="font-semibold">Phone</p>
            <a href={SITE.phoneHref} className="text-stone underline-offset-4 hover:text-ember hover:underline">
              {SITE.phoneDisplay}
            </a>
          </div>
        </li>
        <li className={ROW}>
          <MessageCircle className={ICON} aria-hidden="true" />
          <div>
            <p className="font-semibold">WhatsApp</p>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone underline-offset-4 hover:text-ember hover:underline"
            >
              Message us directly
            </a>
          </div>
        </li>
      </ul>

      <ButtonLink href={mapsUrl} variant="outline">
        Get directions
      </ButtonLink>
    </aside>
  )
}
