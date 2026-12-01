export const contactLimits = {
  name: { max: 100 },
  email: { max: 254 },
  subject: { max: 150 },
  message: { min: 10, max: 2000 },
} as const

/** Hidden form field that people never see. Anything in it marks the sender as a bot. */
export const honeypotField = 'hp_website'

export interface ContactInput {
  name: string
  email: string
  subject: string
  message: string
}

export type ContactErrors = Partial<Record<keyof ContactInput, string>>

const emailPattern = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]{2,}$/

/** Shared by the form and the API route so both enforce the same rules. */
export function validateContact(raw: Record<string, unknown>): {
  data: ContactInput
  errors: ContactErrors
} {
  const read = (key: keyof ContactInput) => {
    const value = raw[key]
    return typeof value === 'string' ? value.trim() : ''
  }

  const data: ContactInput = {
    name: read('name'),
    email: read('email'),
    subject: read('subject'),
    message: read('message').replace(/\r\n/g, '\n'),
  }
  const errors: ContactErrors = {}
  const { name, email, subject, message } = contactLimits

  if (!data.name) errors.name = 'Please enter your name.'
  else if (data.name.length > name.max) errors.name = `Use ${name.max} characters or fewer.`

  if (data.email.length > email.max || !emailPattern.test(data.email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (data.subject.length > subject.max) {
    errors.subject = `Use ${subject.max} characters or fewer.`
  }

  if (data.message.length < message.min || data.message.length > message.max) {
    errors.message = `Your message must be ${message.min} to ${message.max} characters.`
  }

  return { data, errors }
}
