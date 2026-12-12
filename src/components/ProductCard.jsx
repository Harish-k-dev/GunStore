import { useState } from 'react'
import { formatINR } from '../utils/currency.js'

export default function ProductCard({ product, onEnquire }) {
  const { name, category, caliber, capacity, price, rating, badge, description, image, cutout } = product
  // If the image file is missing, we fall back to a styled letter placeholder
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <article className="product-card">
      {/* --img feeds a blurred copy of the photo behind it, so any shape of image fills the card nicely */}
      <div
        className={`product-image ${cutout ? 'cutout' : ''}`}
        style={image && !imgFailed ? { '--img': `url(${image})` } : undefined}
      >
        {image && !imgFailed ? (
          <img
            src={image}
            alt={name}
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="product-placeholder">{name.charAt(0)}</div>
        )}
        <span className="product-category">{category}</span>
        {badge && <span className="product-badge">{badge}</span>}
      </div>

      <div className="product-body">
        <div className="product-head">
          <h3>{name}</h3>
          <span className="rating">★ {rating}</span>
        </div>

        <p className="product-desc">{description}</p>

        <ul className="specs">
          <li><span>Caliber</span><strong>{caliber}</strong></li>
          <li><span>Capacity</span><strong>{capacity}</strong></li>
        </ul>

        <div className="product-foot">
          <div className="price">
            {formatINR(price)}
            <small>per unit · incl. GST (demo)</small>
          </div>
          <button className="btn btn-primary btn-sm" onClick={() => onEnquire(product)}>
            Enquire
          </button>
        </div>
      </div>
    </article>
  )
}
