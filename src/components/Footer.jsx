export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <div className="brand">
            <span className="logo-mark">IR</span>
            <span className="brand-name">Ironridge Arms</span>
          </div>
          <p className="footer-note">
            Demo website created for full-stack learning. No real products are sold here.
          </p>
        </div>
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
      <div className="footer-bottom">
        © {new Date().getFullYear()} Ironridge Arms (Demo). Always follow local laws and store firearms safely.
      </div>
    </footer>
  )
}
