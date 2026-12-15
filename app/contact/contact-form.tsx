"use client"

import { useState, type FormEvent } from "react"
import { ArrowRight } from "lucide-react"
import { contactMethods, emailPattern, phonePattern, services, taxFilings } from "./contact-fields"
import { sendEmail } from "./send-email"
import styles from "./contact.module.css"

type Status = "idle" | "pending" | "invalid" | "error" | "success"

function Options({ choices }: { choices: Record<string, string> }) {
  return Object.entries(choices).map(([value, label]) => (
    <option key={value} value={value}>{label}</option>
  ))
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle")
  const pending = status === "pending"

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return

    const form = event.currentTarget
    const data = new FormData(form)
    setStatus("pending")
    try {
      const result = await sendEmail(data)
      if (result === "success") {
        form.reset()
        setStatus("success")
      } else {
        setStatus(result === "invalid" ? "invalid" : "error")
      }
    } catch {
      setStatus("error")
    }
  }

  return (
    <form
      className={styles.form}
      aria-labelledby="consultation-heading"
      method="post"
      onSubmit={handleSubmit}
      onChange={() => setStatus("idle")}
    >
      <h2 id="consultation-heading">Request a consultation</h2>
      <p className={styles.note}>Fields marked * are required.</p>

      <fieldset className={styles.fields} disabled={pending}>
        <label>
          Name *
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            maxLength={120}
            pattern=".*\S.*"
            title="Enter your name."
          />
        </label>
        <label>
          Phone number *
          <input
            id="phone"
            type="tel"
            name="phone"
            autoComplete="tel"
            required
            maxLength={40}
            pattern={phonePattern.source}
            title="Enter a phone number with 7 to 15 digits."
          />
        </label>
        <label>
          Email address *
          <input
            id="email"
            type="email"
            name="email"
            autoComplete="email"
            required
            maxLength={254}
            pattern={emailPattern.source}
            title="Enter an address such as name@example.com."
          />
        </label>
        <label>
          Preferred contact method
          <select name="preferred-contact" defaultValue="">
            <option value="">No preference</option>
            <Options choices={contactMethods} />
          </select>
        </label>
        <label className={styles.wide}>
          Which service interests you?
          <select name="service" defaultValue="">
            <option value="">Not sure yet</option>
            <Options choices={services} />
          </select>
        </label>
        <label>
          Tax filing type
          <select name="tax-filing" defaultValue="">
            <option value="">Not sure</option>
            <Options choices={taxFilings} />
          </select>
        </label>
        <label>
          Annual revenue
          <input id="revenue" name="revenue" maxLength={60} placeholder="Approximate amount" />
        </label>
        <fieldset className={`${styles.wide} ${styles.radios}`}>
          <legend>Do you use QuickBooks Online?</legend>
          <label><input type="radio" name="quickbooks" value="yes" defaultChecked /> Yes</label>
          <label><input type="radio" name="quickbooks" value="no" /> No</label>
        </fieldset>
      </fieldset>

      <button type="submit" className="btn" disabled={pending}>
        <span aria-live="polite">{pending ? "Sending…" : "Send request"}</span>
        <ArrowRight aria-hidden="true" size={18} />
      </button>
      <p role="status" className={styles.status}>
        {status === "success" && "Thank you. Your request was sent. We’ll be in touch to arrange a time."}
      </p>
      <p role="alert" className={styles.error}>
        {status === "invalid" && "Check your contact details and selections, then try again."}
        {status === "error" && (
          <>We couldn’t confirm your request. Please try again or call <a href="tel:+12086080931">(208) 608-0931</a>.</>
        )}
      </p>
    </form>
  )
}
