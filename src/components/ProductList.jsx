import { useState } from 'react'
import { products, categories } from '../data/products.js'
import ProductCard from './ProductCard.jsx'

export default function ProductList({ active, setActive, onEnquire }) {
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('default')

  let list = products.filter(
    (p) =>
      (active === 'All' || p.category === active) &&
      p.name.toLowerCase().includes(search.toLowerCase())
  )

  if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price)
  if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price)
  if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)

  return (
    <section id="products" className="section">
      <div className="container">
        <h2 className="section-title">Our Catalogue</h2>
        <p className="section-sub">
          Prices are in Indian Rupees (₹) and are demo values. All sales are subject to licence and background checks.
        </p>

        <div className="toolbar">
          <div className="tabs">
            {categories.map((c) => (
              <button
                key={c}
                className={`tab ${active === c ? 'active' : ''}`}
                onClick={() => setActive(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="filters">
            <input
              type="search"
              placeholder="Search models..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="default">Sort: Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {list.length === 0 ? (
          <p className="empty">No products match your search.</p>
        ) : (
          <div className="product-grid">
            {list.map((p) => (
              <ProductCard key={p.id} product={p} onEnquire={onEnquire} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
