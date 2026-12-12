const quickCategories = [
  { label: 'Rifles', value: 'Rifle' },
  { label: 'Handguns', value: 'Handgun' },
  { label: 'Shotguns', value: 'Shotgun' },
]

export default function Hero({ onCategory }) {
  return (
    <section id="home" className="hero">
      {/* Photo on the right side (public/images/hero.jpg) */}
      <div className="hero-media" aria-hidden="true" />

      <div className="container hero-inner">
        <p className="eyebrow"><span className="star">★</span> Premier Sporting &amp; Tactical Firearms</p>

        <h1>
          Precision. Performance.
          <span className="accent"> Reliability.</span>
        </h1>

        <h2 className="hero-sub">
          The premier destination for <span className="accent">firearms, optics &amp; outdoor gear</span>
        </h2>

        <p className="hero-text">
          Explore our curated collection of rifles, handguns and shotguns from trusted
          makers. Every sale includes licence verification, a safety briefing and
          lifetime support from our certified staff.
        </p>

        <div className="hero-actions">
          <a href="#products" className="btn btn-primary">Shop All Firearms →</a>
          <a href="#contact" className="btn btn-ghost">Send an Enquiry</a>
        </div>

        <ul className="trust">
          <li>✓ 100% licence verified</li>
          <li>✓ Free delivery over ₹4,999 (demo)</li>
          <li>✓ Top brands in stock</li>
        </ul>
      </div>

      {/* Quick category bar, like the design mock-up */}
      <nav className="cat-bar" aria-label="Quick categories">
        <div className="container cat-bar-inner">
          {quickCategories.map((c) => (
            <button key={c.value} onClick={() => onCategory(c.value)}>
              {c.label}
            </button>
          ))}
          <button onClick={() => onCategory('All')}>View all</button>
        </div>
      </nav>
    </section>
  )
}
