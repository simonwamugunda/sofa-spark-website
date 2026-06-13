import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { getServiceBySlug } from './serviceImages'

const WHATSAPP_PHONE = '254712312922'

export default function ServicePage(){
  const { slug } = useParams()
  const service = getServiceBySlug(slug)

  if (!service) {
    return (
      <section className="section">
        <div className="container">
          <h2>Service not found</h2>
          <p className="lead">Please choose a service from the list.</p>
          <Link to="/services" className="btn">View Services</Link>
        </div>
      </section>
    )
  }

  const bookingText = `Hi, I want to book ${service.label}.`

  return (
    <>
      <section
        className="page-hero"
        style={{ backgroundImage: `url(${service.hero})` }}
      >
        <div className="container page-hero-inner">
          <div className="hero-text">
            <p className="eyebrow">Sofa Spark service</p>
            <h2>{service.label}</h2>
            <p className="hero-sub">{service.desc}</p>
            <a
              href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(bookingText)}`}
              className="btn"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp to Book
            </a>
          </div>
        </div>
      </section>

      <section className="service-page section">
        <div className="container">
          <div className="service-layout">
            <div className="service-media large">
              <img src={service.images[0]} alt={service.label} />
            </div>
            <div className="service-content">
              <p className="eyebrow">What you get</p>
              <h3>A cleaner finish without the booking stress.</h3>
              <p>{service.pitch}</p>
              <h4>Why choose us?</h4>
              <ul className="check-list">
                {service.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
                <li>Friendly team serving Limuru, Karanjee and Manguo</li>
              </ul>
              <a
                href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(bookingText)}`}
                className="btn"
                target="_blank"
                rel="noreferrer"
              >
                Request a Quote
              </a>
            </div>
          </div>

          <div className="process-list" aria-label="Booking process">
            <div>
              <strong>1. Message us</strong>
              <span>Tell us the service, area, and preferred time.</span>
            </div>
            <div>
              <strong>2. Get confirmation</strong>
              <span>We confirm availability and guide you on the next step.</span>
            </div>
            <div>
              <strong>3. Enjoy the clean</strong>
              <span>Our team arrives ready to clean carefully and neatly.</span>
            </div>
          </div>

          <h4 className="gallery-title">Recent Work Gallery</h4>
          <div className="service-gallery">
            {service.images.map((src, idx) => (
              <div key={src} className="gallery-item" aria-label={`${service.label} image ${idx + 1}`}>
                <img src={src} alt={`${service.label} ${idx + 1}`} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
