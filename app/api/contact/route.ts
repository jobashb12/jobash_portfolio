import { profile } from '@/data/portfolio'
import { honeypotField, validateContact } from '@/lib/contact'

const reply = (body: Record<string, unknown>, status = 200) => Response.json(body, { status })

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return reply({ error: 'Invalid request body.' }, 400)
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return reply({ error: 'Invalid request body.' }, 400)
  }
  const fields = body as Record<string, unknown>

  // Pretend success so bots get no signal.
  if (fields[honeypotField]) return reply({ ok: true })

  const { data, errors } = validateContact(fields)
  if (Object.keys(errors).length > 0) {
    return reply({ error: 'Please check the highlighted fields.', errors }, 400)
  }

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
    const missing = Object.entries({ RESEND_API_KEY, CONTACT_TO_EMAIL })
      .filter(([, value]) => !value)
      .map(([key]) => key)
    console.error(`Contact form: missing environment variables: ${missing.join(', ')}`)
    return reply({ error: 'The contact form is not configured yet.', missing }, 503)
  }

  const subject = (data.subject || `New message from ${data.name}`).replace(/[\r\n]+/g, ' ')

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL || `${profile.name} Portfolio <onboarding@resend.dev>`,
        to: [CONTACT_TO_EMAIL],
        reply_to: data.email,
        subject: `[Portfolio] ${subject}`,
        text: `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    })

    if (!response.ok) {
      console.error(`Contact form: Resend returned ${response.status}: ${await response.text()}`)
      return reply({ error: 'The email service rejected the message.' }, 502)
    }
  } catch (error) {
    console.error('Contact form: could not reach Resend', error)
    return reply({ error: 'The email service could not be reached.' }, 502)
  }

  return reply({ ok: true })
}
