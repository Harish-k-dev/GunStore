import { useState, useEffect } from 'react'
import { products } from '../data/products.js'

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  city: '',
  enquiryType: 'Product enquiry',
  product: '',
  message: '',
  legalAge: false,
  consent: false,
}

export default function ContactForm({ selectedProduct }) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  // Pre-fill product when user clicks "Enquire" on a card
  useEffect(() => {
    if (selectedProduct) {
      setForm((f) => ({ ...f, product: selectedProduct.name, enquiryType: 'Product enquiry' }))
    }
  }, [selectedProduct])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  const validate = () => {
    const err = {}
    if (form.fullName.trim().length < 3) err.fullName = 'Please enter your full name'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Enter a valid email address'
    if (!/^[0-9+\-\s]{8,15}$/.test(form.phone)) err.phone = 'Enter a valid phone number'
    if (!form.city.trim()) err.city = 'City is required'
    if (form.message.trim().length < 10) err.message = 'Message should be at least 10 characters'
    if (!form.legalAge) err.legalAge = 'You must confirm you are of legal age'
    if (!form.consent) err.consent = 'Please accept to continue'
    return err
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const err = validate()
    setErrors(err)
    if (Object.keys(err).length > 0) return

    setSubmitting(true)
    setSubmitError('')

    try {
      const response = await fetch('http://localhost:5000/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const result = await response.json()
      if (!response.ok) {
        throw new Error(result.error || 'Failed to submit enquiry')
      }
      setSubmitted(true)
      setForm(initialForm)
    } catch (error) {
      setSubmitError(error.message || 'Could not connect to the server.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <section id="contact" className="section section-alt">
        <div className="container">
          <div className="success-card">
            <div className="success-icon">✓</div>
            <h2>Thank you!</h2>
            <p>
              Your enquiry has been received and saved. Our team will contact you within 24 hours.
            </p>
            <button className="btn btn-primary" onClick={() => setSubmitted(false)}>
              Send another enquiry
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="section section-alt">
      <div className="container contact-layout">
        <div className="contact-info">
          <h2 className="section-title left">Get in Touch</h2>
          <p>
            Have a question about a model, licensing or transfers? Fill in the form and
            a certified advisor will get back to you.
          </p>
          <ul className="info-list">
            <li><span>📍</span> 42 Ridge Road, Madurai, Tamil Nadu</li>
            <li><span>📞</span> +91 90000 00000</li>
            <li><span>✉️</span> hello@ironridge.demo</li>
            <li><span>🕘</span> Mon – Sat, 10:00 – 18:00</li>
          </ul>
        </div>

        <form className="form" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <div className="field">
              <label htmlFor="fullName">Full name</label>
              <input id="fullName" name="fullName" value={form.fullName} onChange={handleChange} />
              {errors.fullName && <small className="error">{errors.fullName}</small>}
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
              {errors.email && <small className="error">{errors.email}</small>}
            </div>
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="phone">Phone</label>
              <input id="phone" name="phone" value={form.phone} onChange={handleChange} />
              {errors.phone && <small className="error">{errors.phone}</small>}
            </div>
            <div className="field">
              <label htmlFor="city">City</label>
              <input id="city" name="city" value={form.city} onChange={handleChange} />
              {errors.city && <small className="error">{errors.city}</small>}
            </div>
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="enquiryType">Enquiry type</label>
              <select id="enquiryType" name="enquiryType" value={form.enquiryType} onChange={handleChange}>
                <option>Product enquiry</option>
                <option>Licensing help</option>
                <option>Safety training</option>
                <option>General question</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="product">Product (optional)</label>
              <select id="product" name="product" value={form.product} onChange={handleChange}>
                <option value="">— None —</option>
                {products.map((p) => (
                  <option key={p.id} value={p.name}>{p.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="field">
            <label htmlFor="message">Your message</label>
            <textarea id="message" name="message" rows="4" value={form.message} onChange={handleChange} />
            {errors.message && <small className="error">{errors.message}</small>}
          </div>

          <label className="check">
            <input type="checkbox" name="legalAge" checked={form.legalAge} onChange={handleChange} />
            <span>I confirm that I am of legal age to purchase firearms in my region.</span>
          </label>
          {errors.legalAge && <small className="error">{errors.legalAge}</small>}

          <label className="check">
            <input type="checkbox" name="consent" checked={form.consent} onChange={handleChange} />
            <span>I agree to be contacted regarding my enquiry.</span>
          </label>
          {errors.consent && <small className="error">{errors.consent}</small>}

          {submitError && <p className="error">{submitError}</p>}

          <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit Enquiry'}
          </button>
        </form>
      </div>
    </section>
  )
}
