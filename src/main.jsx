import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import logoUrl from './assets/akhuwat-logo.webp'
import { copy, directionsUrl, languages } from './store'
import './styles.css'

function initialLanguage() {
  try {
    const saved = localStorage.getItem('akhuwat-language')
    return languages.find(({ id }) => id === saved) ?? languages[0]
  } catch {
    return languages[0]
  }
}

function App() {
  const [language, setLanguage] = useState(initialLanguage)
  const content = copy[language.id]

  useEffect(() => {
    document.documentElement.lang = language.id
    document.documentElement.dir = language.direction
    document.title = `${content.name} | ${content.locality}`

    try {
      localStorage.setItem('akhuwat-language', language.id)
    } catch {
      // Language switching still works when browser storage is disabled.
    }
  }, [language, content])

  return (
    <>
      <a className="skip-link" href="#main">{content.skip}</a>
      <header className="site-header">
        <div className="container header-inner">
          <span className="wordmark">{content.name}</span>
          <div className="languages" role="group" aria-label={content.language} dir="ltr">
            {languages.map((option) => (
              <button
                aria-pressed={language.id === option.id}
                key={option.id}
                lang={option.id}
                dir={option.direction}
                onClick={() => setLanguage(option)}
                type="button"
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="container" id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="locality">{content.locality}</p>
            <h1 id="hero-title">
              {content.headline[0]}
              <br />
              {content.headline[1]}
            </h1>
            <p className="intro">{content.intro}</p>
            <a className="directions" href={directionsUrl}>
              {content.directions}
              <span className="directions-arrow" aria-hidden="true" />
            </a>
          </div>
          <div className="brand-panel">
            <img src={logoUrl} alt="" width="1280" height="1062" />
          </div>
        </section>

        <section className="visit" aria-labelledby="visit-title">
          <h2 id="visit-title">{content.visit}</h2>
          <dl className="visit-details">
            <div>
              <dt>{content.hoursLabel}</dt>
              <dd>{content.hours}</dd>
            </div>
            <div>
              <dt>{content.addressLabel}</dt>
              <dd>{content.address}</dd>
            </div>
          </dl>
        </section>
      </main>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
