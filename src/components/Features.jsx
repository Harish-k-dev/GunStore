const features = [
  {
    icon: '🛡️',
    title: 'Fully Licensed',
    text: 'We operate under all required licences and follow every local regulation on sales and transfers.',
  },
  {
    icon: '🎯',
    title: 'Expert Guidance',
    text: 'Certified instructors help you pick the right firearm for your needs and experience level.',
  },
  {
    icon: '🔒',
    title: 'Safety First',
    text: 'Free safety briefing, a lockbox with every handgun and storage advice for your home.',
  },
  {
    icon: '🚚',
    title: 'Secure Transfers',
    text: 'Shipping goes only to licensed dealers. Paperwork is handled for you from start to finish.',
  },
]

export default function Features() {
  return (
    <section id="why" className="section section-alt">
      <div className="container">
        <h2 className="section-title">Why Choose Ironridge</h2>
        <p className="section-sub">Trusted service, honest pricing and a focus on safe ownership.</p>
        <div className="feature-grid">
          {features.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
