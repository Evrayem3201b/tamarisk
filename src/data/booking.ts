export type Seating = 'Indoor' | 'Patio' | 'Counter'

export const SEATING: { value: Seating; hint: string }[] = [
  { value: 'Indoor', hint: 'Air-conditioned dining room' },
  { value: 'Patio', hint: 'Shaded terrace under the tamarisks' },
  { value: 'Counter', hint: 'Facing the grill, up to two guests' },
]

export const PARTY_SIZES = [1, 2, 3, 4, 5, 6, 7, 8]

// 6:00 pm to 10:30 pm, every half hour
export const TIME_SLOTS: string[] = Array.from({ length: 10 }, (_, i) => {
  const minutes = 18 * 60 + i * 30
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
})

export type Reservation = {
  id: string
  code: string
  party: number
  date: string // YYYY-MM-DD, local
  time: string // HH:mm, 24 hour
  seating: Seating
  name: string
  contact: string
  notes: string
}

export function toISODate(d: Date) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function slotStart(date: string, time: string) {
  const [y, mo, d] = date.split('-').map(Number)
  const [h, mi] = time.split(':').map(Number)
  return new Date(y, mo - 1, d, h, mi, 0, 0)
}

export function formatTime(time: string) {
  const [h, m] = time.split(':').map(Number)
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'pm' : 'am'}`
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).format(
    slotStart(date, '12:00'),
  )
}

export function guestsLabel(n: number) {
  return n === 1 ? '1 guest' : `${n} guests`
}

/**
 * A few slots are always marked full so the flow can be tested.
 * Replace with a real availability check if you add a backend.
 */
export function isSlotAvailable(date: string, time: string, seating: Seating, party: number, now: Date) {
  if (!date) return false
  if (slotStart(date, time).getTime() < now.getTime() + 45 * 60_000) return false
  if (seating === 'Counter' && party > 2) return false
  let hash = 0
  for (const ch of `${date}|${time}|${seating}`) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0
  return hash % 7 !== 0
}
