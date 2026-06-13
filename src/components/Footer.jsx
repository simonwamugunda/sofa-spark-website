import React from 'react'

export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <h4 className="footer-title">Sofa Spark</h4>
            <p className="footer-tagline">
              Guru-level cleaning for <strong>sofas</strong>, <strong>carpets</strong> & <strong>mattresses</strong>.
              Fast responses. Eco-friendly results.
            </p>
            <div className="footer-cta">
              <a
                className="btn btn-ghost btn-small"
                href={`https://wa.me/0712312922?text=${encodeURIComponent('Hi, I want an instant quote.')}`}
                target="_blank"
                rel="noreferrer"
              >
                Get Instant Quote
              </a>
            </div>
          </div>

          <div className="footer-grid">
            <div className="footer-col">
              <h5>Hotline</h5>
              <p><a href="tel:0712312922">0712312922</a></p>
              <p><a href="tel:0739018641">0739018641</a></p>
              <p className="footer-note">We confirm booking quickly on WhatsApp.</p>
            </div>

            <div className="footer-col">
              <h5>Areas We Serve</h5>
              <p>Limuru · Karanjee · Manguo</p>
              <p className="footer-note">On-time cleaning slots available.</p>
            </div>

            <div className="footer-col">
              <h5>Top Services</h5>
              <ul className="footer-links">
                <li><a href="/services/sofa-cleaning">Sofa Cleaning</a></li>
                <li><a href="/services/carpet-cleaning">Carpet Cleaning</a></li>
                <li><a href="/services/mattress-cleaning">Mattress Cleaning</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Sofa Spark. Cleaned with care.</span>
          <span className="footer-small">Eco-friendly • Fast turnaround • Professional finish</span>
        </div>
      </div>
    </footer>
  )
}

