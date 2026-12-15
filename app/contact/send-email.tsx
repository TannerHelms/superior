"use server"

import { contactMethods, emailPattern, phonePattern, services, taxFilings } from "./contact-fields"

function getOption(options: Record<string, string>, value: string) {
  if (!value) return "Not specified"
  return Object.hasOwn(options, value) ? options[value] : null
}

export async function sendEmail(form: FormData) {
  if (!(form instanceof FormData)) return "invalid"

  const read = (field: string) => {
    const value = form.get(field)
    return typeof value === "string" ? value.trim() : ""
  }
  const name = read("name")
  const email = read("email")
  const phone = read("phone")
  const revenue = read("revenue")
  const preferredContact = getOption(contactMethods, read("preferred-contact"))
  const taxFiling = getOption(taxFilings, read("tax-filing"))
  const service = getOption(services, read("service"))
  const quickbooks = getOption({ yes: "Yes", no: "No" }, read("quickbooks"))

  if (
    !name || name.length > 120 || /[\r\n]/.test(name) ||
    email.length > 254 || !emailPattern.test(email) ||
    phone.length > 40 || !phonePattern.test(phone) ||
    revenue.length > 60 || /[\r\n]/.test(revenue) ||
    !preferredContact || !taxFiling || !service || !quickbooks
  ) {
    return "invalid"
  }

  const apiKey = process.env.BREVO_API_KEY
  if (!apiKey) return "error"

  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      cache: "no-store",
      headers: { "api-key": apiKey, "Content-Type": "application/json", Accept: "application/json" },
      signal: AbortSignal.timeout(15000),
      body: JSON.stringify({
        sender: { name: "Tanner Helms", email: "tannerhelms01@gmail.com" },
        to: [
          { name: "Tanner Helms", email: "tanner.helms@tarifflo.com" },
          { name: "Superior Cloud Accounting", email: "superior.cloud.acctg@gmail.com" },
        ],
        subject: "Superior - New Contact Form Submission",
        textContent: [
          "New Contact Request",
          "",
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone: ${phone}`,
          `Preferred Contact Method: ${preferredContact}`,
          `QuickBooks: ${quickbooks}`,
          `Revenue: ${revenue || "Not specified"}`,
          `Service: ${service}`,
          `Tax Filing: ${taxFiling}`,
        ].join("\n"),
      }),
    })
    if (response.status !== 201) return "error"
    const { messageId } = await response.json()
    return typeof messageId === "string" && messageId.trim() ? "success" : "error"
  } catch {
    return "error"
  }
}
