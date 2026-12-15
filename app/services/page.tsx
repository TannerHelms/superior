import type { Metadata } from "next"
import Link from "next/link"
import { ArrowDown, ArrowRight } from "lucide-react"
import styles from "./services.module.css"

export const metadata: Metadata = {
  title: "Small Business Accounting Services",
  description:
    "Explore QuickBooks Online cleanup, monthly bookkeeping, live training, financial advisory, and tax preparation, with support in four languages.",
}

const services = [
  {
    id: "cleanup",
    title: "Bookkeeping cleanup",
    summary: "Catch-up bookkeeping fills in missing months. Cleanup corrects mistakes in the entries you already have.",
    detail:
      "Our U.S.-based bookkeepers can help with either or both in QuickBooks Online. If you’re unsure how far back to go, start with the last month you know was accurate.",
  },
  {
    id: "accounting",
    title: "Monthly accounting",
    summary: "A dedicated bookkeeper keeps your income and expenses up to date in QuickBooks Online each month.",
    detail:
      "With current records, you can compare spending from month to month, track cash flow, and prepare for taxes without having to piece together a year’s worth of transactions at once.",
  },
  {
    id: "training",
    title: "QuickBooks Online training",
    summary: "Learn to keep your own books with live guidance on the tasks you handle most often.",
    detail:
      "Bring a question from your day-to-day work, like how to apply a payment to an invoice or why an expense appears twice. We’ll walk through it with you in QuickBooks Online.",
  },
  {
    id: "advisory",
    title: "Financial advisory",
    summary: "Sales are up, so why is cash tight? Our advisors review your books to help you answer questions like this.",
    detail:
      "We can help you understand what’s changed in your business finances or work through a specific QuickBooks issue, like an account balance that doesn’t match your records.",
  },
  {
    id: "tax",
    title: "Tax preparation",
    summary: "We help keep your books ready for tax season and look for opportunities to reduce your business’s tax liability.",
    detail:
      "When you reach out, tell us which tax year you’re preparing for, how your business files, and whether your books are current. That helps us identify any cleanup needed before filing.",
  },
  {
    id: "languages",
    title: "Multilingual support",
    summary: "Talk with our team in English, French, Spanish, or Mandarin Chinese.",
    detail:
      "Let us know which language you prefer when you get in touch. You can discuss your records and ask follow-up questions in real time.",
  },
]

export default function ServicesPage() {
  return (
    <>
      <header className={`wrap ${styles.intro}`}>
        <div>
          <p className="kicker">Our services</p>
          <h1 className="page-title">Small business accounting.</h1>
          <p className={`lead ${styles.lead}`}>
            Get caught up in QuickBooks Online, hand off your monthly bookkeeping, or learn to keep your own books with live help.
          </p>
          <Link href="/contact" className="btn">
            Request a consultation <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <nav className={styles.index} aria-label="Jump to a service">
          {services.map(({ id, title }, index) => (
            <a key={id} href={`#${id}`}>
              <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              {title}
              <ArrowDown size={17} aria-hidden="true" />
            </a>
          ))}
        </nav>
      </header>

      <div className="wrap">
        {services.map(({ id, title, summary, detail }, index) => (
          <section key={id} id={id} className={styles.service} aria-labelledby={`${id}-title`}>
            <div className={`reveal ${styles.row}`}>
              <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h2 id={`${id}-title`}>{title}</h2>
              <div className={styles.copy}>
                <p>{summary}</p>
                <p>{detail}</p>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className={styles.contact}>
        <div className={`wrap reveal ${styles.nextStep}`}>
          <div>
            <h2 className="section-title">Not sure where to start?</h2>
            <p className="lead">
              Tell us what’s taking up your time and we’ll help you choose a service. Base plans start at $300 per month.
            </p>
          </div>
          <Link href="/contact" className="btn">
            Talk to our team <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
