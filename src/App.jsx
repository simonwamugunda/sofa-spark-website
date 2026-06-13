import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Services from './components/Services'
import Contact from './components/Contact'
import ServicePage from './pages/ServicePage'
import ServicesIndex from './pages/ServicesIndex'
import Faq from './pages/Faq'
import Home from './pages/Home'
import ContactPage from './pages/ContactPage'
import { Routes, Route } from 'react-router-dom'

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/services" element={<ServicesIndex/>} />
          <Route path="/services/:slug" element={<ServicePage/>} />
          <Route path="/faq" element={<Faq/>} />
          <Route path="/contact" element={<ContactPage/>} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
