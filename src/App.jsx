import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Features from './components/Features.jsx'
import ProductList from './components/ProductList.jsx'
import ContactForm from './components/ContactForm.jsx'
import Footer from './components/Footer.jsx'
import AgeGate from './components/AgeGate.jsx'
import './App.css'

export default function App() {
  const [verified, setVerified] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [category, setCategory] = useState('All')

  // Clicking "Enquire" on a product scrolls to the form and pre-fills the product
  const handleEnquire = (product) => {
    setSelectedProduct(product)
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  // Clicking a quick category in the hero filters the catalogue and scrolls to it
  const handleCategory = (value) => {
    setCategory(value)
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {!verified && <AgeGate onConfirm={() => setVerified(true)} />}
      <Navbar />
      <main>
        <Hero onCategory={handleCategory} />
        <Features />
        <ProductList
          active={category}
          setActive={setCategory}
          onEnquire={handleEnquire}
        />
        <ContactForm selectedProduct={selectedProduct} />
      </main>
      <Footer />
    </>
  )
}
