import React from 'react'

export default function Home(){
  return (
    <section
      className="page-hero"
      style={{ backgroundImage: `url(/IMAGES/sofa1.jpg)` }}
    >
      <div className="container page-hero-inner">
        <div className="hero-text">
          <h1>Sofa Spark</h1>
          <p className="hero-sub">We bring sofas, carpets and mattresses back to life. Fast, eco-friendly cleaning across Kiambu.</p>
          <a href="/contact" className="btn">Book a Service</a>
        </div>
      </div>
    </section>
  )
}

