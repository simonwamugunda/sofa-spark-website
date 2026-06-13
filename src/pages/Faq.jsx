import React from 'react'

const faqs = [
  { q: 'How do I book a cleaning service?', a: 'Send us a WhatsApp message or use the contact form. Tell us your service, location, and preferred time, then we confirm availability.' },
  { q: 'What areas do you serve?', a: 'We currently serve Limuru, Karanjee, Manguo, and nearby areas in Kiambu.' },
  { q: 'Are your cleaning products safe for homes?', a: 'Yes. We use eco-conscious cleaning solutions and choose methods that are suitable for normal home and office use.' },
  { q: 'Can I book more than one service at once?', a: 'Yes. You can combine sofa, carpet, mattress, laundry, and post-construction cleaning depending on what your space needs.' },
  { q: 'How fast can you respond?', a: 'We respond fastest on WhatsApp and confirm the next available cleaning slot as soon as possible.' }
]

export default function Faq(){
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: `url(/IMAGES/mattress1.jpg)` }}>
        <div className="container page-hero-inner">
          <div className="hero-text">
            <p className="eyebrow">Customer questions</p>
            <h2>FAQ</h2>
            <p className="hero-sub">Clear answers about booking, service areas, safety, and how Sofa Spark helps you get a cleaner space with less effort.</p>
          </div>
        </div>
      </section>

      <section className="faq section">
        <div className="container">
          <div className="section-heading narrow">
            <p className="eyebrow">Before you book</p>
            <h2>Everything you need to know to schedule confidently.</h2>
          </div>
          <div className="faq-list">
            {faqs.map((f) => (
              <details key={f.q} className="faq-item">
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
