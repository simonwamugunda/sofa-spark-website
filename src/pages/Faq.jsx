import React from 'react'

const faqs = [
  { q: 'How do I book?', a: 'Call or use the contact form; we will confirm availability.' },
  { q: 'What areas do you serve?', a: 'Limuru, Karanjee and Manguo in Kiambu.' },
  { q: 'Are your cleaners eco-friendly?', a: 'Yes — we use eco-safe cleaning solutions.' }
]

export default function Faq(){
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: `url(/IMAGES/mattress1.jpg)` }}>
        <div className="container page-hero-inner">
          <div className="hero-text">
            <h2>FAQ</h2>
            <p className="hero-sub">Quick answers about our cleaning process and service areas.</p>
          </div>
        </div>
      </section>

      <section className="faq section">
        <div className="container">
          <div className="faq-list">
            {faqs.map((f, i) => (
              <details key={i} className="faq-item">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

