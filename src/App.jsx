import { useState } from 'react'
import './App.css'
import {
  AUDIOBOOK_LINKS,
  CAMPAIGN,
  DUAL_PORTRAITS,
  LOCATIONS,
  SHARE_QUOTES,
  SURFACE_DEPTH,
  WATER_PRICES,
  WHY_WATER,
} from './data/campaign'
import WaterApp from './WaterApp'

const BUY_LINKS = [
  {
    name: 'Volante',
    label: 'Förlagets webshop',
    href: 'https://volanteshop.com/bok/vattenkrig/',
    primary: true,
  },
  {
    name: 'Adlibris',
    label: 'Beställ online',
    href: 'https://www.adlibris.com/se/bok/david-lillemagi-vattenkrig-9789179654955',
  },
  {
    name: 'Bokus',
    label: 'Beställ online',
    href: 'https://www.bokus.com/cgi-bin/product_search.cgi?search_word=Vattenkrig+Lillemägi',
  },
]

const REVIEWS = [
  {
    quote:
      'Årets mörkaste och mest spännande debut, gastkramande inblick i en cynisk värld fylld av pengar.',
    author: 'Pascal Engman',
    role: 'Författare',
  },
  {
    quote:
      'Debuten Vattenkrig känns inte som ett verk av en nybörjare, snarare ett tryggt och väloljat hantverk med fantastiska karaktärer och en ledig gestaltning. Lillemägi lyckas skildra den sunkiga och destruktiva delen av finansbranschen på ett lysande sätt. Men hans stora talang är människorna han skildrar. Karaktärerna bokstavligen hoppar ut från boken och ger mig en bitchslap. Lapidus och Engman bör se upp, det är en ny king i stan.',
    author: 'Denise Rudberg',
    role: 'Författare',
  },
]

const NAV_LINKS = [
  { href: '#vattenkalkyl', label: 'Vattenkalkyl' },
  { href: '#ljudbok', label: 'Ljudbok' },
  { href: '#under-ytan', label: 'Under ytan' },
  { href: '#karaktarer', label: 'Karaktärer' },
  { href: '#platser', label: 'Platser' },
  { href: '#dela', label: 'Dela' },
]

function ShareQuoteCard({ quote }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    const payload = `"${quote.text}" — ${quote.attribution}\n\nVattenkrig av David Lillemägi`
    try {
      await navigator.clipboard.writeText(payload)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <article className="share-card">
      <p className="share-card-text">"{quote.text}"</p>
      <p className="share-card-attr">{quote.attribution}</p>
      <div className="share-card-footer">
        <span className="share-card-brand">Vattenkrig</span>
        <button type="button" className="share-copy" onClick={handleCopy}>
          {copied ? 'Kopierat' : 'Kopiera'}
        </button>
      </div>
    </article>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeLocation, setActiveLocation] = useState(LOCATIONS[0].id)

  const closeMenu = () => setMenuOpen(false)
  const selectedLocation =
    LOCATIONS.find((loc) => loc.id === activeLocation) ?? LOCATIONS[0]

  return (
    <div className="site">
      <div className="ambient" aria-hidden="true" />

      <nav className="nav" aria-label="Huvudnavigering">
        <a href="#" className="nav-logo" onClick={closeMenu}>
          Vattenkrig
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          aria-label={menuOpen ? 'Stäng meny' : 'Öppna meny'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <ul id="nav-menu" className={`nav-links${menuOpen ? ' open' : ''}`}>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            </li>
          ))}
          <li className="nav-links-cta">
            <a href="#kop" className="nav-cta" onClick={closeMenu}>
              Köp boken
            </a>
          </li>
        </ul>

        <a href="#kop" className="nav-cta nav-cta-desktop">
          Köp boken
        </a>
      </nav>

      <header className="hero">
        <div className="hero-content">
          <p className="hero-eyebrow">Thrillerdebut · Volante</p>
          <h1>Vattenkrig</h1>
          <p className="hero-tagline">
            Där sex är pengar och pengar är makt. Det som döljs under ytan är
            värre än vi vågar tro.
          </p>
          <div className="hero-actions">
            <a href="#kop" className="btn btn-primary">
              Köp boken
            </a>
            <a href="#ljudbok" className="btn btn-secondary">
              Lyssna
            </a>
          </div>
          <div className="hero-meta">
            <span>
              Författare
              <strong>David Lillemägi</strong>
            </span>
            <span>
              Utgivning
              <strong>11 juni 2026</strong>
            </span>
            <span>
              Ljudbok
              <strong>Simon J Berger</strong>
            </span>
          </div>
        </div>
        <div className="hero-cover">
          <img
            src="/images/cover.jpg"
            alt="Omslag till Vattenkrig av David Lillemägi. Formgivning: Eric Thunfors."
            width={380}
            height={570}
            fetchPriority="high"
          />
        </div>
      </header>

      <div className="pull-quote" aria-label="Utvalt citat">
        <p>
          <span>Exit möter en svensk American Psycho</span>
          — någonstans mellan Stockholm, rivieran och Dubai.
        </p>
      </div>

      <WaterApp />

      <section className="section section-audiobook" id="ljudbok">
        <p className="section-label">Ljudbok</p>
        <h2>Samma röst. Ny mörker.</h2>
        <div className="audiobook-grid">
          <div className="audiobook-copy">
            <p className="audiobook-lead">
              {CAMPAIGN.messaging.exitEcho.body}
            </p>
            <ul className="audiobook-proof">
              {CAMPAIGN.messaging.exitEcho.proofPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="audiobook-platforms">
              {AUDIOBOOK_LINKS.map((link) => (
                <a
                  key={link.name}
                  className="btn btn-secondary"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
          <div className="audiobook-trailer">
            <div className="trailer-visual" aria-hidden="true">
              <span className="trailer-wave" />
              <span className="trailer-wave" />
              <span className="trailer-wave" />
            </div>
            <p className="trailer-label">Inläst av</p>
            <p className="trailer-name">Simon J Berger</p>
            <p className="trailer-note">
              Känd från tv-serien Exit — nu bakom mikrofonen i Vattenkrig.
              Begär 30–60 sek klipp från Volante för Reels och Stories.
            </p>
            <a href="#kop" className="btn btn-primary">
              Hitta boken
            </a>
          </div>
        </div>
      </section>

      <section className="section" id="recensioner">
        <p className="section-label">Recensioner</p>
        <h2>Årets mörkaste debut</h2>
        <div className="quotes">
          {REVIEWS.map((review) => (
            <blockquote key={review.author} className="quote">
              <p>{review.quote}</p>
              <footer>
                <cite>{review.author}</cite>
                <span>{review.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="section" id="under-ytan">
        <p className="section-label">Kampanj · Under ytan</p>
        <h2>{CAMPAIGN.messaging.underYtan.headline}</h2>
        <p className="section-intro">{CAMPAIGN.messaging.underYtan.body}</p>

        <div className="water-prices">
          {WATER_PRICES.map((item) => (
            <article
              key={item.place}
              className={`water-price water-price-${item.tone}`}
            >
              <p className="water-place">{item.place}</p>
              <p className="water-detail">{item.detail}</p>
              <p className="water-amount">
                {item.price}
                <span>{item.unit}</span>
              </p>
            </article>
          ))}
        </div>

        <div className="surface-depth">
          <div className="surface-depth-head">
            <span>Det du ser</span>
            <span>Det som döljs</span>
          </div>
          {SURFACE_DEPTH.map((row) => (
            <div key={row.surface} className="surface-depth-row">
              <p>{row.surface}</p>
              <p>{row.depth}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="om">
        <p className="section-label">Om boken</p>
        <h2>En glittrande, kall värld</h2>
        <div className="synopsis">
          <div>
            <p className="synopsis-lead">
              En mörkt satirisk samtidsthriller om rikedom utan gränser — och
              människor reducerade till sina finansiella tillgångar.
            </p>
            <div className="locations">
              <span className="location-tag">Stockholm</span>
              <span className="location-tag">Rivieran</span>
              <span className="location-tag">Dubai</span>
            </div>
          </div>
          <div>
            <p>
              Julie är fångad i gränslös lyx. Ständigt på jakt efter nästa nivå
              av rikedom har hon gått från sugardejting och hemliga appar för de
              superrika till att vara gift med en av världens mest förmögna män.
              Men hon har alltid haft en väg ut i tankarna, något som avslöjar
              mörkret runt henne och gör att hon ser ljuset ovanför ytan.
            </p>
            <p>
              Bankkillen Ed ser ner på världen från sin skyskrapa i Stockholm.
              Där flyttar han pengar åt sig själv och finanseliten, och firar
              framgångarna med likasinnade på nattklubbar runt Stureplan och i
              Dubai. Samtidigt är han en outsider, och äcklad av svagheten runt
              sig lever han ett dubbelliv där andra människor helt saknar värde
              — precis som vatten, råvaran som ska ta honom till total rikedom.
            </p>
            <p>
              När han möter Julie ser han för första gången någon som kanske kan
              släcka hans törst, och en ny besatthet tar form.
            </p>
            <p className="synopsis-hook">
              Vattenkrig öppnar dörren till en glittrande, kall värld. Thrillern
              ställer frågor om vad som händer när girighet och resursbrist —
              inte minst vatten — driver utvecklingen framåt.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="karaktarer">
        <p className="section-label">Karaktärer</p>
        <h2>Två vägar in i samma mörker</h2>
        <div className="characters">
          <article className="character">
            <h3>Julie</h3>
            <p>
              Från sugardejting till ett liv i extrem lyx — gift med en av
              världens mest förmögna män. Hon jagar ständigt nästa nivå av
              rikedom, men bär på en hemlig väg ut. Något i henne ser ljuset
              ovanför ytan, även när allt runt omkring försöker dra henne
              djupare ner.
            </p>
          </article>
          <article className="character">
            <h3>Ed</h3>
            <p>
              Finansmannen som obehindrat glider genom den globala ekonomins
              toppskikt. Outsidern som firar framgångarna på Stureplan och i
              Dubai, men lever ett dubbelliv där andra människor saknar värde —
              precis som vatten, råvaran som ska ta honom till total rikedom.
              Tills han möter Julie.
            </p>
          </article>
        </div>

        <div className="dual-portraits">
          <p className="dual-label">Dubbelporträtt · samma kväll</p>
          {DUAL_PORTRAITS.map((row) => (
            <article key={row.moment} className="dual-row">
              <h3>{row.moment}</h3>
              <div className="dual-cols">
                <p>
                  <span>Julie</span>
                  {row.julie}
                </p>
                <p>
                  <span>Ed</span>
                  {row.ed}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="platser">
        <p className="section-label">Platser</p>
        <h2>Stockholm · Rivieran · Dubai</h2>
        <p className="section-intro">
          Tre scener. En kall logik. Välj en plats och läs dig in under ytan.
        </p>
        <div className="map-layout">
          <div className="map-tabs" role="tablist" aria-label="Platser i boken">
            {LOCATIONS.map((loc) => (
              <button
                key={loc.id}
                type="button"
                role="tab"
                aria-selected={activeLocation === loc.id}
                className={`map-tab${activeLocation === loc.id ? ' active' : ''}`}
                onClick={() => setActiveLocation(loc.id)}
              >
                {loc.name}
              </button>
            ))}
          </div>
          <article className="map-panel" role="tabpanel">
            <p className="map-tagline">{selectedLocation.tagline}</p>
            <h3>{selectedLocation.name}</h3>
            <p>{selectedLocation.vignette}</p>
          </article>
        </div>
      </section>

      <section className="section section-why" id="varfor-vatten">
        <p className="section-label">Tema</p>
        <h2>{WHY_WATER.title}</h2>
        <p className="why-lead">{WHY_WATER.lead}</p>
        <div className="why-body">
          {WHY_WATER.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="section" id="dela">
        <p className="section-label">Dela</p>
        <h2>Citat redo att spridas</h2>
        <p className="section-intro">
          Kopiera ett citat till Stories, LinkedIn eller BookTok — eller ladda
          ner SVG-kort för grafik.
        </p>
        <div className="share-grid">
          {SHARE_QUOTES.map((quote) => (
            <ShareQuoteCard key={quote.id} quote={quote} />
          ))}
        </div>
        <div className="share-downloads">
          <a className="btn btn-secondary" href="/share/quote-engman.svg" download>
            SVG · Engman
          </a>
          <a className="btn btn-secondary" href="/share/quote-tagline.svg" download>
            SVG · Tagline
          </a>
          <a className="btn btn-secondary" href="/share/quote-hook.svg" download>
            SVG · Hook
          </a>
        </div>
      </section>

      <section className="section" id="forfattare">
        <p className="section-label">Författare</p>
        <h2>David Lillemägi</h2>
        <div className="author">
          <img
            className="author-photo"
            src="/images/author.jpg"
            alt="David Lillemägi, författare till Vattenkrig. Foto: Karin Bylund."
            width={280}
            height={280}
            loading="lazy"
          />
          <div>
            <h3>Från producent till författare</h3>
            <ul className="author-credentials">
              <li>Journalist och exekutiv producent</li>
              <li>Prisbelönt dokumentärt berättande</li>
              <li>
                Bakom några av Sveriges mest populära tv-program och podcasts
              </li>
            </ul>
            <p>
              David Lillemägi har under många år arbetat bakom kulisserna i
              svensk mediebransch — som beställare av berättelser snarare än
              berättare. Med Vattenkrig tar han själv plats som författare, med
              en thriller som skildrar en sluten värld av pengar och makt.
            </p>
            <p>
              Romanen är hans debut — men recensenterna är tydliga: det här är
              inget nybörjarverk.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-buy" id="kop">
        <p className="section-label">Köp boken</p>
        <h2>Här finns Vattenkrig</h2>
        <p className="buy-intro">
          Beställ idag — i din lokala bokhandel, online eller direkt från
          förlaget.
        </p>
        <div className="buy-grid">
          {BUY_LINKS.map((link) => (
            <a
              key={link.name}
              className={`buy-card${link.primary ? ' buy-card-primary' : ''}`}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <strong>{link.name}</strong>
              <span>{link.label}</span>
            </a>
          ))}
        </div>
        <p className="audiobook-note">
          <strong>Ljudbok</strong> — inläst av Exit-skådespelaren Simon J
          Berger. Finns på Storytel, BookBeat och Nextory. ISBN 9789179654955.
        </p>
      </section>

      <section className="section section-press" id="press">
        <p className="section-label">Press & kampanj</p>
        <h2>Talking points</h2>
        <ul className="talking-points">
          {CAMPAIGN.talkingPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <p>
          Pressbilder, recensionsexemplar och intervjuförfrågningar hanteras av
          förlaget Volante. Kampanjperiod: {CAMPAIGN.period}.
        </p>
        <div className="press-actions">
          <a
            className="btn btn-secondary"
            href="https://volante.se/bocker/vattenkrig/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Pressmaterial hos Volante
          </a>
          <a className="btn btn-secondary" href="/kampanj/brief.json" download>
            Ladda ner kampanjbrief
          </a>
        </div>
      </section>

      <footer className="footer">
        <p className="footer-title">Vattenkrig</p>
        <p>David Lillemägi · Volante · 2026</p>
        <p>
          Omslag: Eric Thunfors · Foto:{' '}
          <a
            href="https://volante.se/bocker/vattenkrig/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Karin Bylund
          </a>
        </p>
      </footer>
    </div>
  )
}

export default App
