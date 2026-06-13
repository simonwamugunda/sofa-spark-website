import React from 'react'
import { Link } from 'react-router-dom'
import { SERVICES } from './serviceImages'

export default function Home(){
  return (
    <>
      <section
        className="page-hero home-hero"
        style={{ backgroundImage: `url(/IMAGES/sofa1.jpg)` }}
      >
        <div className="container page-hero-inner">
          <div className="hero-text">
            <p className="eyebrow">Professional cleaning in Limuru, Karanjee and Manguo</p>
            <h1>Sofa Spark</h1>
            <p className="hero-sub">
              Restore the comfort, color, and freshness of your sofas, carpets, mattresses, laundry, and post-construction spaces with a team that works neatly and responds fast.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn">Book a Service</Link>
              <Link to="/services" className="btn btn-light">View Services</Link>
            </div>
            <div className="proof-list" aria-label="Service strengths">
              <span>Eco-friendly products</span>
              <span>Fast WhatsApp booking</span>
              <span>Careful home handling</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section intro-section">
        <div className="container intro-grid">
          <div>
            <p className="eyebrow">Why customers call us</p>
            <h2>Cleaner furniture, fresher rooms, and a home that feels cared for.</h2>
          </div>
          <p className="lead">
            Sofa Spark helps busy homes, offices, rentals, and small businesses keep their spaces presentable without the stress. We focus on visible results, respectful handling, and simple booking.
          </p>
        </div>
      </section>

      <section className="section services-preview">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Our cleaning services</p>
            <h2>Choose the service your space needs today.</h2>
          </div>
          <div className="services-grid">
            {SERVICES.slice(0, 3).map((service) => (
              <Link key={service.slug} to={`/services/${service.slug}`} className="service-card">
                <div className="service-media">
                  <img src={service.images[0]} alt={service.label} />
                </div>
                <h4>{service.label}</h4>
                <p>{service.desc}</p>
              </Link>
            ))}
          </div>
          <div className="center-action">
            <Link to="/services" className="btn btn-ghost">Explore All Services</Link>
          </div>
        </div>
      </section>
    </>
  )
}
