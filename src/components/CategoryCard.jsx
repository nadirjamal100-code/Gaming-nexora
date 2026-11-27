import { useState } from 'react'
import { Link } from 'react-router-dom'
import CategoryArtwork from './CategoryArtwork.jsx'

export default function CategoryCard({ category, count, index }) {
  const [active, setActive] = useState(false)
  const kind = category.name.toLowerCase()
  return <Link to={`/games?cat=${encodeURIComponent(category.name)}`} className="cat" style={{ '--h': category.hue }} onPointerEnter={() => setActive(true)} onPointerLeave={() => setActive(false)} onFocus={() => setActive(true)} onBlur={() => setActive(false)}>
    <CategoryArtwork kind={kind} active={active} />
    <div className="cat-art-shade" />
    <div className="cat-meta"><span>GENRE / {String(index + 1).padStart(2, '0')}</span><span className="cat-arrow" aria-hidden="true">↗</span></div>
    <div className="cat-content">
      <h3>{category.name}</h3>
      <p>{category.desc}</p>
      <span className="cat-count">{count} {count === 1 ? 'game' : 'games'}</span>
    </div>
  </Link>
}
