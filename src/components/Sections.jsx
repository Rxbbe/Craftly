import { useState } from 'react'
import { boxes, team, faqs, PRICE } from '../data'
import BoxArt from './BoxArt'

const euro = (n) => `€${n.toFixed(2).replace('.', ',')}`

export function Logo() {
  return (
    <a href="#top" className="logo" aria-label="Craftly – naar boven">
      <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true">
        <path d="M6 14 L20 7 L34 14 L34 30 L20 37 L6 30 Z" fill="var(--terra)" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M6 14 L20 21 L34 14 M20 21 L20 37" stroke="var(--ink)" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
        <path d="M20 7 C22 2 28 2 27 6 C26 9 22 9 20 7 Z" fill="var(--mustard)" stroke="var(--ink)" strokeWidth="2" />
      </svg>
      <span>Craftly</span>
    </a>
  )
}

export function Header({ cartCount, onCart }) {
  const [open, setOpen] = useState(false)
  const links = [
    ['#boxen', 'Boxen'],
    ['#hoe', 'Hoe het werkt'],
    ['#abonnement', 'Abonnement'],
    ['#cadeau', 'Cadeau'],
    ['#over', 'Over ons'],
    ['#faq', 'FAQ'],
  ]
  return (
    <header className="header">
      <div className="container header-inner">
        <Logo />
        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Hoofdmenu">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="cart-btn" onClick={onCart} aria-label={`Winkelmand, ${cartCount} items`}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M3 7h18l-2 12H5L3 7Z M8 7a4 4 0 0 1 8 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            </svg>
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  )
}

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">Creatieve hobbyboxen · vanuit Pelt</p>
          <h1>
            Unbox a <em>new</em> hobby.
          </h1>
          <p className="lead">
            Alles wat je nodig hebt voor een nieuw creatief project, in één doos: materialen in de juiste hoeveelheid,
            een helder stappenplan en een instructievideo. Gewoon openen en beginnen.
          </p>
          <div className="hero-cta">
            <a href="#boxen" className="btn btn-primary">Ontdek de boxen</a>
            <a href="#abonnement" className="btn btn-ghost">Neem een abonnement</a>
          </div>
          <ul className="hero-facts">
            <li><strong>5</strong> hobby's om te ontdekken</li>
            <li><strong>{euro(PRICE)}</strong> per box</li>
            <li><strong>0</strong> ervaring nodig</li>
          </ul>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-box">
            <div className="hero-lid" />
            <div className="hero-body"><span>Craftly</span></div>
            <div className="pop pop-1"><BoxArt id="bloemenkralen" /></div>
            <div className="pop pop-2"><BoxArt id="mozaiek" /></div>
            <div className="pop pop-3"><BoxArt id="naaldvilten" /></div>
          </div>
        </div>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k}>
              Kinusaiga ✦ Houtsnijden ✦ Bloemen van kralen ✦ Mozaïek ✦ Naaldvilten ✦ Unbox a new hobby ✦&nbsp;
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HowItWorks() {
  const steps = [
    ['Kies je hobby', 'Kies een box die je aanspreekt, of laat je om de twee maanden verrassen met een abonnement.'],
    ['Unbox', 'Je box komt aan met alle materialen en hulpmiddelen, afgestemd op één project. Niets extra kopen.'],
    ['Volg de stappen', 'Met het stappenplan en de instructievideo ga je meteen aan de slag, ook zonder ervaring.'],
    ['Geniet van je werk', 'Pronk met je creatie, deel ze met #craftly en ontdek misschien wel je nieuwe favoriete hobby.'],
  ]
  return (
    <section className="section" id="hoe">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Hoe het werkt</p>
          <h2>Van doos naar hobby in vier stappen</h2>
        </div>
        <ol className="steps">
          {steps.map(([t, d], i) => (
            <li key={t} className="step">
              <span className="step-num">{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Boxes({ onAdd, onOpen }) {
  return (
    <section className="section section-tint" id="boxen">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Ons assortiment</p>
          <h2>Vijf hobby's om mee te starten</h2>
          <p className="section-sub">Elke box: alle materialen, een stappenplan en een instructievideo. {euro(PRICE)} per box.</p>
        </div>
        <div className="box-grid">
          {boxes.map((b) => (
            <article key={b.id} className="box-card" style={{ '--card': b.color }}>
              <button className="box-visual" onClick={() => onOpen(b)} aria-label={`Meer over ${b.name}`}>
                <BoxArt id={b.id} />
              </button>
              <div className="box-body">
                <div className="box-meta">
                  <span>{b.level}</span>
                  <span>{b.time}</span>
                </div>
                <h3>{b.name}</h3>
                <p>{b.tagline}</p>
                <div className="box-foot">
                  <span className="price">{euro(PRICE)}</span>
                  <div className="box-actions">
                    <button className="btn btn-small btn-ghost" onClick={() => onOpen(b)}>Bekijk</button>
                    <button className="btn btn-small btn-primary" onClick={() => onAdd(b)}>In mandje</button>
                  </div>
                </div>
              </div>
            </article>
          ))}
          <article className="box-card box-card-surprise">
            <div className="surprise-inner">
              <span className="surprise-q">?</span>
              <h3>Verrassingsbox</h3>
              <p>Durf je het aan? Wij kiezen een hobby voor jou. Ideaal als cadeau.</p>
              <button className="btn btn-small btn-light" onClick={() => onAdd({ id: 'verrassing', name: 'Verrassingsbox' })}>
                Verras me · {euro(PRICE)}
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export function BoxModal({ box, onClose, onAdd }) {
  if (!box) return null
  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Sluiten">×</button>
        <div className="modal-visual" style={{ background: box.color }}>
          <BoxArt id={box.id} />
        </div>
        <div className="modal-body">
          <p className="eyebrow">{box.make} · {box.level} · {box.time}</p>
          <h3 id="modal-title">{box.name}</h3>
          <p>{box.description}</p>
          <h4>In de box</h4>
          <ul className="check-list">
            {box.contents.map((c) => <li key={c}>{c}</li>)}
            <li>Stappenplan + instructievideo</li>
          </ul>
          <div className="modal-foot">
            <span className="price">{euro(PRICE)}</span>
            <button className="btn btn-primary" onClick={() => { onAdd(box); onClose() }}>In mandje</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Subscription({ onAdd }) {
  return (
    <section className="section" id="abonnement">
      <div className="container sub-wrap">
        <div className="sub-copy">
          <p className="eyebrow">Abonnement</p>
          <h2>Om de twee maanden een nieuwe hobby in je bus</h2>
          <p>
            Met een Craftly-abonnement ontvang je om de twee maanden een verrassende hobbybox. Je weet nooit wat er komt,
            en dat is net de bedoeling. Zo blijf je nieuwe dingen ontdekken.
          </p>
          <ul className="check-list">
            <li>Elke twee maanden een nieuwe hobby</li>
            <li>Alle materialen, stappenplan en instructievideo</li>
            <li>Ook te geven als cadeauabonnement</li>
          </ul>
        </div>
        <div className="sub-card">
          <span className="sticker">Populair</span>
          <h3>Craftly Club</h3>
          <p className="sub-price"><strong>{euro(PRICE)}</strong> / box</p>
          <p className="muted">Elke 2 maanden geleverd</p>
          <button className="btn btn-primary btn-block" onClick={() => onAdd({ id: 'abonnement', name: 'Craftly Club-abonnement' })}>
            Start mijn abonnement
          </button>
          <button className="btn btn-ghost btn-block" onClick={() => onAdd({ id: 'cadeau-abonnement', name: 'Cadeauabonnement' })}>
            Geef als cadeau
          </button>
        </div>
      </div>
    </section>
  )
}

export function Gift() {
  return (
    <section className="section gift" id="cadeau">
      <div className="container gift-inner">
        <div>
          <p className="eyebrow eyebrow-light">Cadeau-idee</p>
          <h2>Geen idee wat je moet geven?</h2>
          <p>
            Stop met eindeloos zoeken. Geef een Craftly box en laat iemand een nieuwe hobby ontdekken.
            Perfect voor verjaardagen, feestdagen of gewoon omdat het kan.
          </p>
          <a href="#boxen" className="btn btn-light">Kies een cadeaubox</a>
        </div>
        <div className="gift-tag" aria-hidden="true">
          <span>Voor jou ♥</span>
          <small>Unbox a new hobby</small>
        </div>
      </div>
    </section>
  )
}

export function Sustainability() {
  const items = [
    ['Juiste hoeveelheden', 'Je krijgt precies wat je nodig hebt voor één project. Geen grote verpakkingen die half ongebruikt blijven liggen.'],
    ['Minder verpakking', 'We beperken overbodige verpakking en kiezen waar mogelijk voor gerecycleerde en recycleerbare materialen.'],
    ['Eerlijk gemaakt', 'Creatieve makers worden eerlijk vergoed en we letten op goede arbeidsomstandigheden bij onze leveranciers.'],
  ]
  return (
    <section className="section section-tint" id="duurzaam">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Duurzaam ondernemen</p>
          <h2>Creatief, zonder verspilling</h2>
        </div>
        <div className="eco-grid">
          {items.map(([t, d]) => (
            <div key={t} className="eco-card">
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section className="section" id="over">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Over ons</p>
          <h2>Vier makers, één missie</h2>
          <p className="section-sub">
            Wij helpen mensen nieuwe hobby's en vaardigheden ontdekken, hun creativiteit stimuleren en eindeloze zoektochten
            naar het juiste cadeau voorkomen. Want niemand is te oud om zijn creatieve brein te triggeren.
          </p>
        </div>
        <div className="team-grid">
          {team.map((m) => (
            <div key={m.name} className="team-card">
              <div className="avatar" style={{ background: m.color }}>
                {m.name.split(' ').map((p) => p[0]).join('')}
              </div>
              <h3>{m.name}</h3>
              <p className="role">{m.role}</p>
              <p className="muted">{m.trait}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section section-tint" id="faq">
      <div className="container faq-wrap">
        <div className="section-head left">
          <p className="eyebrow">FAQ</p>
          <h2>Veelgestelde vragen</h2>
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <div key={f.q} className={`faq-item ${open === i ? 'is-open' : ''}`}>
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                {f.q}
                <span className="faq-icon" aria-hidden="true">+</span>
              </button>
              <div className="faq-answer"><p>{f.a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Newsletter() {
  const [sent, setSent] = useState(false)
  return (
    <section className="section newsletter">
      <div className="container news-inner">
        <h2>Blijf op de hoogte van nieuwe boxen</h2>
        <p>Teasers, kortingen en creatieve uitdagingen, recht in je inbox.</p>
        {sent ? (
          <p className="thanks">Bedankt! Je hoort snel van ons. ✦</p>
        ) : (
          <form className="news-form" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
            <label className="sr-only" htmlFor="email">E-mailadres</label>
            <input id="email" type="email" required placeholder="jouw@email.be" />
            <button className="btn btn-primary" type="submit">Inschrijven</button>
          </form>
        )}
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <Logo />
          <p className="muted">Unbox a new hobby.<br />Pelt, België</p>
        </div>
        <div>
          <h4>Shop</h4>
          <a href="#boxen">Hobbyboxen</a>
          <a href="#abonnement">Abonnement</a>
          <a href="#cadeau">Cadeaus</a>
        </div>
        <div>
          <h4>Craftly</h4>
          <a href="#over">Over ons</a>
          <a href="#duurzaam">Duurzaamheid</a>
          <a href="#faq">FAQ</a>
        </div>
        <div>
          <h4>Volg ons</h4>
          <a href="#" aria-label="Instagram">Instagram</a>
          <a href="#" aria-label="TikTok">TikTok</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Craftly BV</span>
        <span>Verzending via PostNL naar België & Nederland</span>
      </div>
    </footer>
  )
}

export function CartDrawer({ open, items, onClose, onRemove, onQty }) {
  const total = items.reduce((s, i) => s + i.qty * PRICE, 0)
  return (
    <>
      <div className={`drawer-backdrop ${open ? 'is-open' : ''}`} onClick={onClose} />
      <aside className={`drawer ${open ? 'is-open' : ''}`} aria-hidden={!open} aria-label="Winkelmand">
        <div className="drawer-head">
          <h3>Je mandje</h3>
          <button className="modal-close static" onClick={onClose} aria-label="Sluiten">×</button>
        </div>
        {items.length === 0 ? (
          <p className="muted drawer-empty">Je mandje is nog leeg. Tijd om een hobby te kiezen!</p>
        ) : (
          <ul className="drawer-list">
            {items.map((i) => (
              <li key={i.id}>
                <div>
                  <strong>{i.name}</strong>
                  <span className="muted">{euro(PRICE)}</span>
                </div>
                <div className="qty">
                  <button onClick={() => onQty(i.id, -1)} aria-label="Minder">−</button>
                  <span>{i.qty}</span>
                  <button onClick={() => onQty(i.id, 1)} aria-label="Meer">+</button>
                  <button className="remove" onClick={() => onRemove(i.id)} aria-label="Verwijderen">Verwijder</button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className="drawer-foot">
          <div className="drawer-total"><span>Subtotaal</span><strong>{euro(total)}</strong></div>
          <p className="muted small">Verzendkosten worden berekend bij het afrekenen.</p>
          <button className="btn btn-primary btn-block" disabled={!items.length}>Afrekenen</button>
        </div>
      </aside>
    </>
  )
}
