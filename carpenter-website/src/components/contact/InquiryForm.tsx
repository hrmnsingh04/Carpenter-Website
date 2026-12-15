import { useState, type FormEvent } from "react"
import { CheckCircle2, Send } from "lucide-react"
import { SITE, whatsappUrl } from "../../data/site"

const PROJECT_TYPES = [
  "Wardrobe",
  "TV Unit",
  "Modular Kitchen",
  "Bedroom Furniture",
  "Custom Furniture",
  "Office Furniture",
  "Storage / Shelving",
  "Other",
]

const FIELD =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-bark placeholder:text-stone/60 focus:border-honey focus:outline-none focus:ring-2 focus:ring-honey/30"
const LABEL = "mb-2 block text-sm font-semibold"

interface Errors {
  name?: string
  phone?: string
}

export default function InquiryForm() {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0])
  const [city, setCity] = useState("")
  const [message, setMessage] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (name.trim().length < 2) e.name = "Please enter your name."
    if (phone.replace(/\D/g, "").length < 7) e.phone = "Please enter a valid phone number."
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) return

    const text = [
      `Hi ${SITE.name}, I'd like a quote.`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Project: ${projectType}`,
      city.trim() && `Location: ${city.trim()}`,
      message.trim() && `Details: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n")

    // No backend yet: the enquiry is sent through WhatsApp with the details filled in.
    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer")
    setSent(true)
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-moss/40 bg-moss/10 p-8 text-center" role="status">
        <CheckCircle2 className="mx-auto h-10 w-10 text-moss" aria-hidden="true" />
        <h2 className="mt-4 font-display text-2xl font-semibold">Thank you, {name.trim().split(" ")[0]}!</h2>
        <p className="mt-2 text-stone">
          Your enquiry has opened in WhatsApp. Just press send there and we&rsquo;ll get back to you shortly.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 text-sm font-semibold text-ember underline underline-offset-4"
        >
          Send another enquiry
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6 rounded-2xl border border-line bg-white/60 p-6 shadow-card sm:p-8">
      <div>
        <h2 className="font-display text-2xl font-semibold">Tell us about your project</h2>
        <p className="mt-2 text-stone">Fill this in and we&rsquo;ll continue the conversation on WhatsApp.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={LABEL}>Full name *</label>
          <input
            id="name"
            className={FIELD}
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && <p id="name-error" className="mt-1 text-sm text-ember">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="phone" className={LABEL}>Phone / WhatsApp *</label>
          <input
            id="phone"
            type="tel"
            className={FIELD}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            autoComplete="tel"
            placeholder="+91 …"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone && <p id="phone-error" className="mt-1 text-sm text-ember">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="type" className={LABEL}>What do you need?</label>
          <select id="type" className={FIELD} value={projectType} onChange={(e) => setProjectType(e.target.value)}>
            {PROJECT_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="city" className={LABEL}>City / area</label>
          <input id="city" className={FIELD} value={city} onChange={(e) => setCity(e.target.value)} autoComplete="address-level2" />
        </div>
      </div>

      <div>
        <label htmlFor="message" className={LABEL}>Project details</label>
        <textarea
          id="message"
          rows={5}
          className={`${FIELD} resize-y`}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Room size, style you like, timeline, budget…"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-honey px-8 py-4 text-sm font-semibold tracking-wide text-bark transition-colors hover:bg-oak sm:w-auto"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        Send enquiry via WhatsApp
      </button>
    </form>
  )
}
