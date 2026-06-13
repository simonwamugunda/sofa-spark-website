import React from 'react'

const services = [
  'Sofa cleaning',
  'Carpet cleaning',
  'Post construction cleaning',
  'Mattress cleaning',
  'Laundry cleaning'
]

export default function Services(){
  return (
    <section id="services" className="services">
      <div className="container">
        <h3>Our Services</h3>
        <ul className="services-list">
          {services.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <div className="areas">
          <strong>Areas we serve:</strong>
          <p>Kiambu: Limuru, Karanjee and Manguo areas</p>
        </div>
      </div>
    </section>
  )
}
