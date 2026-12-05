import { site } from '../data/site'
import { photos } from '../data/photos'
import { Photo } from './Photo'

export function Header() {
  return (
    <header className="topbar on-dark">
      <div className="wrap-wide topbar-inner">
        <a className="brand" href="#top">
          {site.name}
        </a>
        <nav aria-label="Primary">
          <ul className="nav">
            <li><a href="#menu">Menu</a></li>
            <li><a href="#reserve">Reserve</a></li>
            <li><a href="#visit">Visit</a></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export function Hero() {
  return (
    <section className="hero on-dark" aria-labelledby="hero-title">
      <Photo src={photos.hero.src} alt={photos.hero.alt} className="hero-photo" eager />
      <div className="hero-shade" aria-hidden="true" />

      <div className="wrap-wide hero-inner">
        <div className="hero-title-row">
          <p className="hero-side hero-side-left">Naama Bay,<br />Sharm El Sheikh</p>
          <h1 id="hero-title" className="display rise">
            Beef over<br />charcoal
          </h1>
          <p className="hero-side hero-side-right">Dinner<br />every evening</p>
        </div>

        <div className="hero-foot">
          <div className="hero-intro rise d2">
            <p className="lede">
              Tamarisk is a small steakhouse in Naama Bay serving aged beef, Red Sea fish and fresh bread from a charcoal grill.
            </p>
            <div className="actions">
              <a className="btn btn-light" href="#reserve">Reserve a table</a>
              <a className="link" href="#menu">Read the menu</a>
            </div>
          </div>

          <aside className="hero-card rise d3" aria-label="Opening hours">
            <p className="hero-card-title">Opening hours</p>
            {site.hours.map((h) => (
              <div key={h.days} className="hero-card-row">
                <span>{h.days}</span>
                <span>{h.time}</span>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  )
}

const craft = [
  { title: 'Aged', text: 'Twenty-eight days on the bone before a steak reaches the grill.', photo: photos.aged },
  { title: 'Fired', text: 'Mesquite charcoal, lit every afternoon. Never gas.', photo: photos.fired },
  { title: 'Rested', text: 'Each steak sits a few minutes off the heat, then goes straight to your table.', photo: photos.rested },
]

export function Craft() {
  return (
    <section className="section section-deep" aria-labelledby="craft-title">
      <div className="wrap-wide">
        <div className="craft-head">
          <h2 id="craft-title" className="display">Aged, fired, rested</h2>
          <p>We keep the method short and the menu shorter. This is how a steak gets to your table.</p>
        </div>
        <ul className="craft-grid">
          {craft.map((c) => (
            <li key={c.title}>
              <Photo src={c.photo.src} alt={c.photo.alt} className="tile" />
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="wrap-wide footer-inner">
        <div>
          <p className="footer-brand">{site.name}</p>
          <p className="footer-line">Come hungry. Stay for the coffee.</p>
        </div>
        <address>
          {site.address[0]}
          <br />
          {site.address[1]}
        </address>
        <p>
          {site.hours[0].days}, {site.hours[0].time}
          <br />
          {site.hours[1].days}, {site.hours[1].time}
        </p>
        <p>
          <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
          <br />
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <p className="credits">
          Photographs from Unsplash:{' '}
          {Object.values(photos).map((p, i, all) => (
            <span key={p.page}>
              <a href={p.page}>{p.credit}</a>
              {i < all.length - 1 ? ', ' : '.'}
            </span>
          ))}
        </p>
      </div>
    </footer>
  )
}
