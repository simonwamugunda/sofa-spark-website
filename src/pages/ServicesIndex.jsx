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
            <p className="eyebrow">Specialized cleaning services</p>
            <h2>Our Services</h2>
            <p className="hero-sub">From everyday sofa stains to after-construction dust, choose the service you need and we will handle the cleaning with care, speed, and professional finish.</p>
          </div>
        </div>
      </section>

      <section className="services section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Book with confidence</p>
            <h2>Every service is built around visible results and simple scheduling.</h2>
          </div>
          <div className="services-grid">
            {SERVICES.map((s) => (
              <Link key={s.slug} to={`/services/${s.slug}`} className="service-card">
                <div className="service-media">
                  <img src={s.images[0]} alt={s.label} />
                </div>
                <h4>{s.label}</h4>
                <p>{s.desc}</p>
                <span className="text-link">Learn more</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
