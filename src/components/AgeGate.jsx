export default function AgeGate({ onConfirm }) {
  return (
    <div className="agegate">
      <div className="agegate-card">
        <span className="logo-mark">IR</span>
        <h2>Age Verification</h2>
        <p>
          You must be of legal age to view firearm products in your region.
          This is a demo site built for learning purposes only.
        </p>
        <div className="agegate-actions">
          <button className="btn btn-primary" onClick={onConfirm}>
            I am of legal age
          </button>
          <a className="btn btn-ghost" href="https://www.google.com">
            Leave
          </a>
        </div>
      </div>
    </div>
  )
}
