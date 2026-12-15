import PageHeader from "../components/ui/PageHeader"
import InquiryForm from "../components/contact/InquiryForm"
import ContactDetails from "../components/contact/ContactDetails"

export default function Contact() {
  return (
    <>
      <PageHeader title="Let's build your idea" subtitle="Share a few details and we'll get in touch to talk through your project." />
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <InquiryForm />
          <ContactDetails />
        </div>
      </section>
    </>
  )
}
