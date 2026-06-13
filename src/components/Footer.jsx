import React from 'react'
import { Link } from 'react-router-dom'

const WHATSAPP_PHONE = '254712312922'

export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <h4 className="footer-title">Sofa Spark</h4>
            <p className="footer-tagline">
              Professional sofa, carpet, mattress, laundry, and post-construction cleaning for homes and businesses around Kiambu.
            </p>
            <div className="footer-cta">
              <a
                className="btn btn-light btn-small"
                href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent('Hi, I want an instant cleaning quote.')}`}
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
              <p className="footer-note">Fastest booking confirmations happen on WhatsApp.</p>
            </div>

            <div className="footer-col">
              <h5>Areas We Serve</h5>
              <p>Limuru, Karanjee, Manguo</p>
              <p className="footer-note">Nearby Kiambu locations can ask for availability.</p>
            </div>

            <div className="footer-col">
              <h5>Top Services</h5>
              <ul className="footer-links">
                <li><Link to="/services/sofa-cleaning">Sofa Cleaning</Link></li>
                <li><Link to="/services/carpet-cleaning">Carpet Cleaning</Link></li>
                <li><Link to="/services/mattress-cleaning">Mattress Cleaning</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>Copyright {new Date().getFullYear()} Sofa Spark. Cleaned with care.</span>
          <span className="footer-small">Eco-friendly products | Fast turnaround | Professional finish</span>
        </div>
      </div>
    </footer>
  )
}
