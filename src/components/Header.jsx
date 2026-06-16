import React, { useState, useRef, useEffect } from 'react'
import { NavLink } from 'react-router-dom'

const WHATSAPP_PHONE = '254742382148'

const services = [
  { slug: 'sofa-cleaning', label: 'Sofa Cleaning' },
  { slug: 'carpet-cleaning', label: 'Carpet Cleaning' },
  { slug: 'post-construction-cleaning', label: 'Post Construction Cleaning' },
  { slug: 'mattress-cleaning', label: 'Mattress Cleaning' },
  { slug: 'laundry-cleaning', label: 'Laundry Cleaning' }
]

export default function Header(){
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)

  useEffect(() => {
    function onDocumentClick(e){
      if(!rootRef.current) return
      if(!rootRef.current.contains(e.target)) setOpen(false)
    }
    function onKey(e){
      if(e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDocumentClick)
    document.addEventListener('touchstart', onDocumentClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDocumentClick)
      document.removeEventListener('touchstart', onDocumentClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <header className="site-header">
      <div className="container header-inner">
        <NavLink to="/" className="logo" aria-label="Sofa Spark home">Sofa Spark</NavLink>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" end className={({isActive})=> isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink>

          <div className={`nav-dropdown ${open ? 'open' : ''}`} ref={rootRef}>
            <button
              className="nav-link dropdown-toggle"
              aria-haspopup="true"
              aria-expanded={open}
              onClick={() => setOpen(o=>!o)}
            >
              Services
              <span className={`caret ${open ? 'open' : ''}`} aria-hidden="true" />
            </button>

            <div className="dropdown-menu" role="menu" style={{display: open ? 'flex' : 'none'}}>
              {services.map(s => (
                <NavLink
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className={({isActive})=> isActive ? 'dropdown-item active' : 'dropdown-item'}
                  onClick={() => setOpen(false)}
                >{s.label}</NavLink>
              ))}
              <NavLink to="/services" className="dropdown-item" onClick={() => setOpen(false)}>All Services</NavLink>
            </div>
          </div>

          <NavLink to="/faq" className={({isActive})=> isActive ? 'nav-link active' : 'nav-link'}>FAQ</NavLink>
          <NavLink to="/contact" className={({isActive})=> isActive ? 'nav-link active' : 'nav-link'}>Contact</NavLink>

          <a
            className="btn btn-ghost header-cta"
            href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent('Hi, I want to book a cleaning service.')}`}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp Book
          </a>
        </nav>
      </div>
    </header>
  )
}
