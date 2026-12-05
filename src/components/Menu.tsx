import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { categories, tagLabels } from '../data/menu'
import type { Tag } from '../data/menu'
import { photos } from '../data/photos'
import { Photo } from './Photo'

const price = new Intl.NumberFormat('en-US')
const filterTags: Tag[] = ['V', 'VG', 'GF']

export function Menu() {
  const [active, setActive] = useState(categories[0].id)
  const [filters, setFilters] = useState<Tag[]>([])
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({})

  const category = categories.find((c) => c.id === active) ?? categories[0]
  const items = category.items.filter((item) =>
    filters.every((f) => item.tags.includes(f) || (f === 'V' && item.tags.includes('VG'))),
  )

  function toggle(tag: Tag) {
    setFilters((cur) => (cur.includes(tag) ? cur.filter((t) => t !== tag) : [...cur, tag]))
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = categories.length - 1
    let next = index
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = index === last ? 0 : index + 1
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = index === 0 ? last : index - 1
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = last
    else return
    e.preventDefault()
    const id = categories[next].id
    setActive(id)
    tabs.current[id]?.focus()
  }

  return (
    <section id="menu" className="menu-section" aria-labelledby="menu-title">
      <div className="menu-cell">
        <div className="menu-card">
          <h2 id="menu-title" className="display">The menu</h2>

          <div className="tabs" role="tablist" aria-label="Menu courses">
            {categories.map((c, i) => (
              <button
                key={c.id}
                id={`tab-${c.id}`}
                ref={(el) => {
                  tabs.current[c.id] = el
                }}
                role="tab"
                type="button"
                aria-selected={c.id === active}
                aria-controls="menu-panel"
                tabIndex={c.id === active ? 0 : -1}
                className="tab"
                onClick={() => setActive(c.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                {c.title}
              </button>
            ))}
          </div>

          <div id="menu-panel" role="tabpanel" aria-labelledby={`tab-${category.id}`}>
            <p className="panel-blurb">{category.blurb}</p>

            {items.length > 0 ? (
              <ul className="items">
                {items.map((item) => (
                  <li key={item.name} className="item">
                    <div className="item-head">
                      <span className="item-name">{item.name}</span>
                      {item.tags.map((t) => (
                        <abbr key={t} className="tag" title={tagLabels[t]}>
                          {t}
                        </abbr>
                      ))}
                      <span className="price">
                        <span className="sr">EGP </span>
                        {price.format(item.price)}
                      </span>
                    </div>
                    {item.desc && <p className="item-desc">{item.desc}</p>}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="empty">
                Nothing in this course matches.{' '}
                <button type="button" className="textbtn" onClick={() => setFilters([])}>
                  Clear the filters
                </button>
              </p>
            )}
          </div>

          <div className="filters">
            <p id="filter-label" className="small">Show only</p>
            <div className="chips" role="group" aria-labelledby="filter-label">
              {filterTags.map((t) => (
                <button key={t} type="button" className="chip" aria-pressed={filters.includes(t)} onClick={() => toggle(t)}>
                  {tagLabels[t]}
                </button>
              ))}
            </div>
          </div>

          <p className="small menu-foot">
            V vegetarian, VG vegan, GF gluten-free. Prices are in Egyptian pounds and include tax. A 12% service charge is added to the bill. Please tell us about allergies when you sit down.
          </p>
        </div>
      </div>

      <div className="menu-aside">
        <div className="aside-text">
          <h3 className="display">Steaks,<br />cooked simply.</h3>
          <p>The menu is short on purpose. Pick a cut, add something green, and leave room for basbousa.</p>
          <a className="btn" href="#reserve">Reserve a table</a>
        </div>
        <Photo src={photos.menu.src} alt={photos.menu.alt} className="aside-photo" />
      </div>
    </section>
  )
}
