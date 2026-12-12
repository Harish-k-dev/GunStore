import { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#home" className="brand" onClick={close}>
          <span className="logo-mark">IR</span>
          <span className="brand-name">Ironridge Arms</span>
        </a>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          <a href="#home" onClick={close}>Home</a>
          <a href="#why" onClick={close}>Why Us</a>
          <a href="#products" onClick={close}>Products</a>
          <a href="#contact" onClick={close}>Contact</a>
        </nav>

        <button
          className="menu-btn"
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>
    </header>
  )
}
