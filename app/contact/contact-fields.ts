export const contactMethods = { email: "Email", phone: "Phone" }

export const taxFilings = {
  "schedule-c": "Schedule C",
  "s-corporation": "S Corporation",
  "c-corporation": "C Corporation",
  partnership: "Partnership",
}

export const services = {
  cleanup: "Cleanup",
  monthly: "Monthly Accounting",
  training: "QuickBooks Training",
  advisory: "Financial Advisory",
  tax: "Tax Preparation",
  multilingual: "Multilingual Services",
}

// Shared by the browser's pattern attributes and the server action.
export const phonePattern = /^\+?(?:[ .\(\)\-]*\d){7,15}(?: *(?:[xX]|[eE][xX][tT]\.?) *\d{1,6})?$/
export const emailPattern = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/
