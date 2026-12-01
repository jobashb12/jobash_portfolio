'use client'

import { useState, type FormEvent } from 'react'
import { contact, profile } from '@/data/portfolio'
import { contactLimits, honeypotField, validateContact, type ContactErrors } from '@/lib/contact'

type Status = 'idle' | 'sending' | 'success' | 'error'

const inputClass =
  'w-full rounded-lg border border-input-border bg-background px-4 py-2 aria-invalid:border-red-600 dark:aria-invalid:border-red-400'

const fields = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name', required: true },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true },
  { name: 'subject', label: 'Subject (optional)', type: 'text', autoComplete: 'off', required: false },
] as const

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<ContactErrors>({})
  const { form: copy } = contact

  const showErrors = (form: HTMLFormElement, next: ContactErrors) => {
    setErrors(next)
    setStatus('idle')
    const first = Object.keys(next)[0]
    form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'sending') return

    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form))
    const { errors: found } = validateContact(values)
    if (Object.keys(found).length > 0) {
      showErrors(form, found)
      return
    }

    setErrors({})
    setStatus('sending')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      if (response.ok) {
        form.reset()
        setStatus('success')
        return
      }
      const result = await response.json().catch(() => null)
      if (result?.errors) showErrors(form, result.errors)
      else setStatus('error')
    } catch {
      setStatus('error')
    }
  }

  const errorProps = (name: keyof ContactErrors) => ({
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
  })

  const errorText = (name: keyof ContactErrors) =>
    errors[name] && (
      <p id={`contact-${name}-error`} className="mt-1 text-sm text-red-700 dark:text-red-300">
        {errors[name]}
      </p>
    )

  return (
    <form method="post" action="/api/contact" noValidate onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className={field.name === 'subject' ? 'md:col-span-2' : undefined}>
            <label htmlFor={`contact-${field.name}`} className="mb-2 block text-sm font-medium">
              {field.label}
            </label>
            <input
              id={`contact-${field.name}`}
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              required={field.required}
              maxLength={contactLimits[field.name].max}
              className={inputClass}
              {...errorProps(field.name)}
            />
            {errorText(field.name)}
          </div>
        ))}
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-2 block text-sm font-medium">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          minLength={contactLimits.message.min}
          maxLength={contactLimits.message.max}
          className={`${inputClass} resize-y`}
          {...errorProps('message')}
        />
        {errorText('message')}
      </div>

      {/* Honeypot: hidden from people and assistive technology. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-hp">Leave this field empty</label>
        <input id="contact-hp" name={honeypotField} type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="button-base w-full bg-accent font-semibold text-accent-foreground hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'sending' ? copy.sending : copy.submit}
      </button>

      <div role="status" aria-live="polite" className="text-sm font-medium">
        {status === 'success' && (
          <p className="text-green-800 dark:text-green-300">{copy.success}</p>
        )}
        {status === 'error' && (
          <p className="text-red-700 dark:text-red-300">
            {copy.failure}{' '}
            <a href={`mailto:${profile.email}`} className="break-all underline">
              {profile.email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  )
}
