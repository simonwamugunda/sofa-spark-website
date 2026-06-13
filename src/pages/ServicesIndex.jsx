import React from 'react'
import { Link } from 'react-router-dom'
import { SERVICES } from './serviceImages'

export default function ServicesIndex(){
  return (
    <>
      <section
        className="page-hero"
        style={{ backgroundImage: `url(/IMAGES/carpet1.jpg)` }}
      >
        <div className="container page-hero-inner">
          <div className="hero-text">
            <h2>Our Services</h2>
            <p className="hero-sub">Choose a cleaning service. We’ll handle the rest—fast, professional, and eco-friendly.</p>
          </div>
        </div>
      </section>

      <section className="services section">
        <div className="container">
          <div className="services-grid">
            {SERVICES.map((s) => (
              <Link key={s.slug} to={`/services/${s.slug}`} className="service-card">
                <div className="service-media">
                  <img src={s.images[0]} alt={s.label} />
                </div>
                <h4>{s.label}</h4>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

