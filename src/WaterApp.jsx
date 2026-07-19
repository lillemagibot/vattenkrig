import { useMemo, useState } from 'react'
import {
  COUNTRY_WATER_PRICES,
  FOOD_FOOTPRINTS,
  findFood,
  formatLiters,
  formatPriceSek,
} from './data/waterApp'

const SUGGESTIONS = ['Avokado', 'Hamburgare', 'Kaffe', 'Nötkött', 'Choklad', 'Mjölk']

function FoodWaterTool() {
  const [query, setQuery] = useState('')
  const [submitted, setSubmitted] = useState('')

  const result = useMemo(
    () => (submitted ? findFood(submitted) : null),
    [submitted],
  )

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(query.trim())
  }

  const pickSuggestion = (name) => {
    setQuery(name)
    setSubmitted(name)
  }

  return (
    <div className="water-tool">
      <h3>Vad äter du?</h3>
      <p className="water-tool-intro">
        Skriv in en vara — appen svarar med ungefär hur många liter vatten som
        gått åt att producera den.
      </p>

      <form className="water-search" onSubmit={handleSubmit}>
        <label className="visually-hidden" htmlFor="food-query">
          Livsmedel
        </label>
        <input
          id="food-query"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="t.ex. avokado, kaffe, hamburgare…"
          autoComplete="off"
        />
        <button type="submit" className="btn btn-primary">
          Räkna
        </button>
      </form>

      <div className="water-suggestions">
        {SUGGESTIONS.map((name) => (
          <button
            key={name}
            type="button"
            className="chip"
            onClick={() => pickSuggestion(name)}
          >
            {name}
          </button>
        ))}
      </div>

      {submitted && result && (
        <div className="water-result" aria-live="polite">
          <p className="water-result-label">{result.name}</p>
          <p className="water-result-value">
            <span>{formatLiters(result.liters)}</span> liter
          </p>
          <p className="water-result-unit">{result.unit}</p>
          <p className="water-result-note">{result.note}</p>
        </div>
      )}

      {submitted && !result && (
        <div className="water-result water-result-empty" aria-live="polite">
          <p>
            Hittade inte ”{submitted}”. Prova t.ex.{' '}
            {FOOD_FOOTPRINTS.slice(0, 5)
              .map((food) => food.name.toLowerCase())
              .join(', ')}
            …
          </p>
        </div>
      )}
    </div>
  )
}

function CountryPriceCompare() {
  const tapMax = Math.max(
    ...COUNTRY_WATER_PRICES.filter((c) => c.type === 'tap').map(
      (c) => c.pricePerLiterSek,
    ),
  )
  const bottleMax = Math.max(
    ...COUNTRY_WATER_PRICES.filter((c) => c.type !== 'tap').map(
      (c) => c.pricePerLiterSek,
    ),
  )

  const barWidth = (item) => {
    if (item.type === 'tap') {
      return `${Math.max(6, (item.pricePerLiterSek / tapMax) * 100)}%`
    }
    return `${Math.max(12, (item.pricePerLiterSek / bottleMax) * 100)}%`
  }

  return (
    <div className="water-tool">
      <h3>Vad kostar en liter att dricka?</h3>
      <p className="water-tool-intro">
        Inte vad ledningen tar betalt — utan vad folk faktiskt betalar när de
        dricker. I USA är kranen billig, men många köper flaska.
      </p>

      <p className="price-group-label">När kranen är det man dricker</p>
      <ul className="price-bars">
        {COUNTRY_WATER_PRICES.filter((c) => c.type === 'tap').map((item) => (
          <li key={item.id} className={`price-bar price-bar-${item.type}`}>
            <div className="price-bar-meta">
              <strong>
                {item.country}
                <em>{item.source}</em>
              </strong>
              <span>{formatPriceSek(item.pricePerLiterSek)} / liter</span>
            </div>
            <div className="price-bar-track" aria-hidden="true">
              <div className="price-bar-fill" style={{ width: barWidth(item) }} />
            </div>
            <p className="price-bar-detail">{item.detail}</p>
          </li>
        ))}
      </ul>

      <p className="price-group-label">När flaskan är det man dricker</p>
      <ul className="price-bars">
        {COUNTRY_WATER_PRICES.filter((c) => c.type !== 'tap').map((item) => (
          <li key={item.id} className={`price-bar price-bar-${item.type}`}>
            <div className="price-bar-meta">
              <strong>
                {item.country}
                <em>{item.source}</em>
              </strong>
              <span>{formatPriceSek(item.pricePerLiterSek)} / liter</span>
            </div>
            <div className="price-bar-track" aria-hidden="true">
              <div className="price-bar-fill" style={{ width: barWidth(item) }} />
            </div>
            <p className="price-bar-detail">{item.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function WaterApp() {
  return (
    <section className="section section-water-app" id="vattenkalkyl">
      <p className="section-label">Interaktivt</p>
      <h2>Vattenkalkyl</h2>
      <p className="section-intro">
        I Vattenkrig är vatten mer än en metafor. Här kan du själv se hur mycket
        som gömmer sig i det du äter — och vad en liter egentligen kostar runt
        om i världen.
      </p>

      <div className="water-app-grid">
        <FoodWaterTool />
        <CountryPriceCompare />
      </div>

      <p className="water-disclaimer">
        Matens vattenavtryck är ungefärliga riktvärden. Landjämförelsen mäter
        vad det kostar att *dricka* en liter: kran där det är normalvalet, butik
        där flaskan är det. USA ~15 kr/L bygger på Numbeo (~2,29 USD / 1,5 L) och
        att bara ca 25 % anger oöverfiltrerad kran som huvudkälla (Vivreau 2024).
        Priser varierar mellan städer och märken.
      </p>
    </section>
  )
}
