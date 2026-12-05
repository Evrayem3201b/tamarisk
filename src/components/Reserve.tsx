import { useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import {
  PARTY_SIZES,
  SEATING,
  TIME_SLOTS,
  formatDate,
  formatTime,
  guestsLabel,
  isSlotAvailable,
  slotStart,
  toISODate,
} from '../data/booking'
import type { Reservation, Seating } from '../data/booking'
import { site } from '../data/site'
import { Inquiry } from './Inquiry'

const STORAGE_KEY = 'tamarisk.reservations.v1'

function load(): Reservation[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Reservation[]) : []
  } catch {
    return []
  }
}

function save(list: Reservation[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
  } catch {
    /* storage unavailable: the list simply won't persist */
  }
}

function makeCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let out = ''
  for (let i = 0; i < 4; i++) out += chars[Math.floor(Math.random() * chars.length)]
  return `TK-${out}`
}

function validContact(v: string) {
  const s = v.trim()
  return /^\S+@\S+\.\S+$/.test(s) || s.replace(/\D/g, '').length >= 7
}

type Errors = Partial<Record<'date' | 'time' | 'name' | 'contact', string>>

export function Reserve() {
  const [now, setNow] = useState<Date | null>(null)
  const [list, setList] = useState<Reservation[]>([])
  const [party, setParty] = useState(2)
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [seating, setSeating] = useState<Seating>('Indoor')
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [notes, setNotes] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [confirmed, setConfirmed] = useState<Reservation | null>(null)
  const [cancelling, setCancelling] = useState<string | null>(null)

  const formRef = useRef<HTMLFormElement>(null)
  const confirmRef = useRef<HTMLDivElement>(null)

  // Browser-only values are set after mount so server and client markup match.
  useEffect(() => {
    const d = new Date()
    setNow(d)
    setDate(toISODate(d))
    setList(load())
  }, [])

  useEffect(() => {
    if (confirmed) confirmRef.current?.focus()
  }, [confirmed])

  const minDate = now ? toISODate(now) : ''
  const maxDate = now ? toISODate(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 90)) : ''

  const slots = useMemo(
    () => TIME_SLOTS.map((t) => ({ t, ok: !!now && isSlotAvailable(date, t, seating, party, now) })),
    [date, seating, party, now],
  )
  const anyOpen = slots.some((s) => s.ok)
  const selectedTime = slots.find((s) => s.t === time && s.ok) ? time : ''

  const upcoming = useMemo(() => {
    if (!now) return []
    return list
      .filter((r) => slotStart(r.date, r.time).getTime() + 2 * 3_600_000 >= now.getTime())
      .sort((a, b) => slotStart(a.date, a.time).getTime() - slotStart(b.date, b.time).getTime())
  }, [list, now])

  function changeParty(n: number) {
    setParty(n)
    if (n > 2 && seating === 'Counter') setSeating('Indoor')
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const current = new Date()
    const next: Errors = {}
    if (!date || date < toISODate(current)) next.date = 'Choose today or a later date.'
    if (!selectedTime) next.time = 'Choose a time that is available.'
    else if (!isSlotAvailable(date, selectedTime, seating, party, current)) {
      next.time = 'That time is no longer available. Choose another.'
    }
    if (!name.trim()) next.name = 'Enter the name for the booking.'
    if (!validContact(contact)) next.contact = 'Enter a phone number or an email address.'
    setNow(current)
    setErrors(next)

    if (Object.keys(next).length > 0) {
      requestAnimationFrame(() => {
        formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
      })
      return
    }

    const reservation: Reservation = {
      id: crypto.randomUUID(),
      code: makeCode(),
      party,
      date,
      time: selectedTime,
      seating,
      name: name.trim(),
      contact: contact.trim(),
      notes: notes.trim(),
    }
    const updated = [...list, reservation]
    setList(updated)
    save(updated)
    setConfirmed(reservation)
  }

  function startAnother() {
    setConfirmed(null)
    setTime('')
    setNotes('')
    setErrors({})
  }

  function cancel(id: string) {
    const updated = list.filter((r) => r.id !== id)
    setList(updated)
    save(updated)
    setCancelling(null)
  }

  return (
    <section id="reserve" className="section section-sand" aria-labelledby="reserve-title">
      <div className="wrap-wide">
        <div className="section-head">
          <h2 id="reserve-title" className="display">Reserve a table</h2>
          <p className="muted">
            Dinner only, last seating at {site.lastSeating}. We hold your table for fifteen minutes.
          </p>
        </div>

        <div className="reserve-grid">
          <div>
            {confirmed ? (
              <div className="confirmation" role="status" tabIndex={-1} ref={confirmRef}>
                <h3>Your table is booked.</h3>
                <p className="muted">
                  Reference <strong className="code">{confirmed.code}</strong>. Please quote it if you call us.
                </p>
                <dl className="summary">
                  <div><dt>Date</dt><dd>{formatDate(confirmed.date)}</dd></div>
                  <div><dt>Time</dt><dd>{formatTime(confirmed.time)}</dd></div>
                  <div><dt>Guests</dt><dd>{guestsLabel(confirmed.party)}</dd></div>
                  <div><dt>Seating</dt><dd>{confirmed.seating}</dd></div>
                  <div><dt>Name</dt><dd>{confirmed.name}</dd></div>
                </dl>
                {confirmed.party >= 8 && (
                  <p className="muted">
                    For groups of eight or more we will call to confirm the table layout and any set menu.
                  </p>
                )}
                <button type="button" className="btn btn-ghost" onClick={startAnother}>
                  Book another table
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={onSubmit} noValidate className="form" aria-label="Reserve a table">
                <div className="fields">
                  <div className="field">
                    <label htmlFor="party">Guests</label>
                    <select id="party" value={party} onChange={(e) => changeParty(Number(e.target.value))}>
                      {PARTY_SIZES.map((n) => (
                        <option key={n} value={n}>
                          {n === 8 ? '8 or more' : n}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="date">Date</label>
                    <input
                      id="date"
                      type="date"
                      value={date}
                      min={minDate}
                      max={maxDate}
                      onChange={(e) => setDate(e.target.value)}
                      aria-invalid={errors.date ? true : undefined}
                      aria-describedby={errors.date ? 'date-err' : undefined}
                    />
                    {errors.date && <p id="date-err" className="error">{errors.date}</p>}
                  </div>

                  <fieldset className="field full">
                    <legend>Seating</legend>
                    <div className="chips">
                      {SEATING.map((s) => {
                        const disabled = s.value === 'Counter' && party > 2
                        return (
                          <label key={s.value} className={`radio${disabled ? ' is-disabled' : ''}`}>
                            <input
                              type="radio"
                              name="seating"
                              value={s.value}
                              checked={seating === s.value}
                              disabled={disabled}
                              onChange={() => setSeating(s.value)}
                            />
                            <span>{s.value}</span>
                          </label>
                        )
                      })}
                    </div>
                    <p className="small">{SEATING.find((s) => s.value === seating)?.hint}</p>
                  </fieldset>

                  <fieldset className="field full">
                    <legend>Time</legend>
                    <div className="slots">
                      {slots.map(({ t, ok }) => (
                        <button
                          key={t}
                          type="button"
                          className="slot"
                          disabled={!ok}
                          aria-pressed={selectedTime === t}
                          onClick={() => setTime(t)}
                        >
                          {formatTime(t)}
                        </button>
                      ))}
                    </div>
                    {!anyOpen && now && (
                      <p className="small">No tables left for this choice. Try another date or seating.</p>
                    )}
                    {errors.time && <p className="error" role="alert">{errors.time}</p>}
                  </fieldset>

                  <div className="field">
                    <label htmlFor="name">Name</label>
                    <input
                      id="name"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      aria-invalid={errors.name ? true : undefined}
                      aria-describedby={errors.name ? 'name-err' : undefined}
                    />
                    {errors.name && <p id="name-err" className="error">{errors.name}</p>}
                  </div>

                  <div className="field">
                    <label htmlFor="contact">Phone or email</label>
                    <input
                      id="contact"
                      autoComplete="email"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      aria-invalid={errors.contact ? true : undefined}
                      aria-describedby={errors.contact ? 'contact-err' : undefined}
                    />
                    {errors.contact && <p id="contact-err" className="error">{errors.contact}</p>}
                  </div>

                  <div className="field full">
                    <label htmlFor="notes">Dietary needs or a celebration (optional)</label>
                    <textarea id="notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
                  </div>
                </div>

                {party >= 8 && (
                  <p className="muted">
                    Groups of eight or more are booked now and confirmed by phone. For ten or more, use the form below.
                  </p>
                )}

                <button type="submit" className="btn">Book this table</button>
              </form>
            )}
          </div>

          <aside aria-labelledby="mine-title" className="mine">
            <h3 id="mine-title">Your reservations</h3>
            {upcoming.length === 0 ? (
              <p className="muted">
                None yet. Once you book, your table appears here. Reservations are saved in this browser.
              </p>
            ) : (
              <ul className="res-list">
                {upcoming.map((r) => (
                  <li key={r.id} className="res">
                    <p className="res-when">
                      {formatDate(r.date)}, {formatTime(r.time)}
                    </p>
                    <p className="res-meta">
                      {guestsLabel(r.party)}, {r.seating}. {r.name}. <span className="code">{r.code}</span>
                    </p>
                    {cancelling === r.id ? (
                      <p className="res-actions">
                        <button type="button" className="textbtn danger" onClick={() => cancel(r.id)}>
                          Yes, cancel this table
                        </button>
                        <button type="button" className="textbtn" onClick={() => setCancelling(null)}>
                          Keep it
                        </button>
                      </p>
                    ) : (
                      <p className="res-actions">
                        <button type="button" className="textbtn" onClick={() => setCancelling(r.id)}>
                          Cancel reservation
                        </button>
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </aside>
        </div>

        <div id="visit" className="visit">
          <div>
            <h3>Groups, private dining and questions</h3>
            <p className="muted">
              Planning for ten or more, a private evening, or something we have not covered? Write to us and we will reply within one working day.
            </p>
            <Inquiry />
          </div>

          <div className="contact">
            <h3>Find us</h3>
            <dl className="facts">
              <div>
                <dt>Address</dt>
                <dd>
                  {site.address.map((line) => (
                    <span key={line}>{line}<br /></span>
                  ))}
                </dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>
                  {site.hours.map((h) => (
                    <span key={h.days}>{h.days}: {h.time}<br /></span>
                  ))}
                  Last seating at {site.lastSeating}.
                </dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd><a href={`mailto:${site.email}`}>{site.email}</a></dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
