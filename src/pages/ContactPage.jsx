import React from 'react'

export default function ContactPage(){
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: `url(/IMAGES/sofa2.jpg)` }}>
        <div className="container page-hero-inner">
          <div className="hero-text">
            <h2>Contact Us</h2>
            <p className="hero-sub">Choose a service and message us on WhatsApp—quick booking confirmations.</p>
          </div>
        </div>
      </section>

      <section className="contact section">
        <div className="container">
          <div className="service-layout">
            <div className="service-content">
              <p>
                Call or WhatsApp us at <strong>0712312922</strong> or <strong>0739018641</strong>
              </p>
              <p className="lead">We operate in Kiambu: Limuru; Karanjee and Manguo areas.</p>

              <div style={{ marginTop: 14 }}>
                <a
                  href={`https://wa.me/0712312922?text=${encodeURIComponent('Hi, I want to book a cleaning service.')}`}
                  className="btn"
                >
                  WhatsApp to Book
                </a>
              </div>
            </div>

            <form
              className="contact-form"
              onSubmit={(e)=>{e.preventDefault(); const service = e.currentTarget.service.value; const text = `Hi, I want to book ${service}.`; window.open(`https://wa.me/0712312922?text=${encodeURIComponent(text)}`,'_blank');}}
            >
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
                <select name="service" defaultValue="Sofa cleaning">
                  <option>Sofa cleaning</option>
                  <option>Carpet cleaning</option>
                  <option>Post construction cleaning</option>
                  <option>Mattress cleaning</option>
                  <option>Laundry cleaning</option>
                </select>
              </label>
              <label>
                Message
                <textarea name="message" rows={4} />
              </label>
              <button className="btn" type="submit">Send via WhatsApp</button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}


