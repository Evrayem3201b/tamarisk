import { useState } from 'react'
import type { FormEvent } from 'react'

const topics = ['Large group (ten or more)', 'Private dining', 'A question']

export function Inquiry() {
  const [topic, setTopic] = useState(topics[0])
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState<{ name: string; contact: string } | null>(null)

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (!name.trim()) next.name = 'Enter your name.'
    const c = contact.trim()
    if (!(/^\S+@\S+\.\S+$/.test(c) || c.replace(/\D/g, '').length >= 7)) {
      next.contact = 'Enter a phone number or an email address.'
    }
    if (!message.trim()) next.message = 'Tell us a little about what you need.'
    setErrors(next)
    if (Object.keys(next).length > 0) return
    // Showcase only: nothing is sent. Wire this to your email or WhatsApp provider when ready.
    setSent({ name: name.trim(), contact: c })
  }

  function reset() {
    setSent(null)
    setMessage('')
    setErrors({})
  }

  if (sent) {
    return (
      <div className="confirmation" role="status">
        <h3>Message received.</h3>
        <p className="muted">
          Thank you, {sent.name}. We will reply to {sent.contact} within one working day.
        </p>
        <button type="button" className="btn btn-ghost" onClick={reset}>
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate aria-label="Send an inquiry">
      <div className="fields">
        <div className="field full">
          <label htmlFor="topic">What is this about?</label>
          <select id="topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
            {topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="q-name">Name</label>
          <input
            id="q-name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? 'q-name-err' : undefined}
          />
          {errors.name && <p id="q-name-err" className="error">{errors.name}</p>}
        </div>
        <div className="field">
          <label htmlFor="q-contact">Phone or email</label>
          <input
            id="q-contact"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            aria-invalid={errors.contact ? true : undefined}
            aria-describedby={errors.contact ? 'q-contact-err' : undefined}
          />
          {errors.contact && <p id="q-contact-err" className="error">{errors.contact}</p>}
        </div>
        <div className="field full">
          <label htmlFor="q-message">Message</label>
          <textarea
            id="q-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? 'q-message-err' : undefined}
          />
          {errors.message && <p id="q-message-err" className="error">{errors.message}</p>}
        </div>
      </div>
      <button type="submit" className="btn">Send message</button>
    </form>
  )
}
