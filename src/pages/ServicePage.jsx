import React from 'react'
import { useParams } from 'react-router-dom'
import { getServiceBySlug } from './serviceImages'

export default function ServicePage(){
  const { slug } = useParams()
  const service = getServiceBySlug(slug)

  if (!service) {
    return (
      <section className="section">
        <div className="container">
          <h2>Service not found</h2>
          <p className="lead">Please choose a service from the list.</p>
        </div>
      </section>
    )
  }

  return (
    <>
      <section
        className="page-hero"
        style={{ backgroundImage: `url(${service.hero})` }}
      >
        <div className="container page-hero-inner">
          <div className="hero-text">
            <h2>{service.label}</h2>
            <p className="hero-sub">{service.desc}</p>
            <a
              href={`https://wa.me/0712312922?text=${encodeURIComponent(`Hi, I want to book ${service.label}.`)}`}
              className="btn"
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
              <p>{service.desc}</p>
              <h4>Why choose us?</h4>
              <ul>
                <li>Eco-friendly cleaners</li>
                <li>Experienced staff</li>
                <li>Fast turnaround</li>
              </ul>
              <a
                href={`https://wa.me/0712312922?text=${encodeURIComponent(`Hi, I want to book ${service.label}.`)}`}
                className="btn"
              >
                WhatsApp to Book
              </a>
            </div>
          </div>

          <h4 style={{ marginTop: 18 }}>Gallery</h4>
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

