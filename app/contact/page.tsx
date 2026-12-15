import type { Metadata } from "next"
import { Mail, MapPin, Phone } from "lucide-react"
import ContactForm from "./contact-form"
import styles from "./contact.module.css"

export const metadata: Metadata = {
  title: "Contact & Consultations",
  description:
    "Request a virtual consultation with Superior Cloud Accounting in Eagle, Idaho. Call, email or tell us about your business and the accounting help you need.",
}

export default function ContactPage() {
  return (
    <div className={`wrap ${styles.contact}`}>
      <div className={styles.intro}>
        <p className="kicker">Contact us</p>
        <h1 className="page-title">Let’s talk.</h1>
        <p className="lead">
          Tell us a little about your business and where you could use a hand. We’ll be in touch to
          arrange a virtual consultation.
        </p>
      </div>

      <address className={styles.details}>
        <a href="tel:+12086080931">
          <Phone aria-hidden="true" />
          <span>(208) 608-0931</span>
        </a>
        <a href="mailto:admin@superiorcloudaccounting.com">
          <Mail aria-hidden="true" />
          <span>admin@<wbr />superiorcloudaccounting.com</span>
        </a>
        <a href="https://www.google.com/maps/search/?api=1&query=Eagle%2C+ID+83616">
          <MapPin aria-hidden="true" />
          <span>Eagle, Idaho 83616<small>Virtual office</small></span>
        </a>
      </address>

      <ContactForm />
    </div>
  )
}
