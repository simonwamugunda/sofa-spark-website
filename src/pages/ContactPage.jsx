import React from 'react'

const WHATSAPP_PHONE = '254712312922'

export default function ContactPage(){
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: `url(/IMAGES/sofa2.jpg)` }}>
        <div className="container page-hero-inner">
          <div className="hero-text">
            <p className="eyebrow">Book Sofa Spark</p>
            <h2>Contact Us</h2>
            <p className="hero-sub">Tell us what needs cleaning and we will help you choose the right service, confirm availability, and get your booking moving fast.</p>
          </div>
        </div>
      </section>

      <section className="contact section">
        <div className="container">
          <div className="service-layout">
            <div className="service-content contact-card">
              <p className="eyebrow">Fast response</p>
              <h3>Ready for a cleaner home or workplace?</h3>
              <p className="lead">
                Call or WhatsApp us and we will confirm your service, location, and the next available cleaning slot.
              </p>
              <div className="contact-lines">
                <a href="tel:0712312922">0712312922</a>
                <a href="tel:0739018641">0739018641</a>
              </div>
              <p className="muted-copy">Serving Limuru, Karanjee, Manguo, and nearby Kiambu areas.</p>

              <div className="contact-actions">
                <a
                  href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent('Hi, I want to book a cleaning service.')}`}
                  className="btn"
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp to Book
                </a>
              </div>
            </div>

            <form
              className="contact-form"
              onSubmit={(e)=>{
                e.preventDefault()
                const form = e.currentTarget
                const service = form.service.value
                const name = form.name.value
                const phone = form.phone.value
                const message = form.message.value
                const text = `Hi, my name is ${name}. I want to book ${service}. My phone number is ${phone}. ${message}`
                window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`, '_blank')
              }}
            >
              <div>
                <p className="eyebrow">Quick booking form</p>
                <h3>Send service details</h3>
              </div>
              <label>
                Name
                <input name="name" required />
              </label>
              <label>
                Phone
                <input name="phone" required />
              </label>
              <label>
                Service
                <select name="service" defaultValue="Sofa Cleaning">
                  <option>Sofa Cleaning</option>
                  <option>Carpet Cleaning</option>
                  <option>Post Construction Cleaning</option>
                  <option>Mattress Cleaning</option>
                  <option>Laundry Cleaning</option>
                </select>
              </label>
              <label>
                Message
                <textarea name="message" rows={4} placeholder="Tell us your location, preferred day, or what needs cleaning." />
              </label>
              <button className="btn" type="submit">Send via WhatsApp</button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
