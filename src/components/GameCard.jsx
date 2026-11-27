import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Play, Star } from 'lucide-react'
import GameArtwork from './GameArtwork.jsx'

export default function GameCard({ game }) {
  const [active, setActive] = useState(false)

  const tilt = event => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - .5
    const y = (event.clientY - rect.top) / rect.height - .5
    event.currentTarget.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 4}deg) translateY(-3px)`
  }
  const reset = event => {
    event.currentTarget.style.transform = ''
    setActive(false)
  }

  return <article
    className="card game"
    style={{ '--game-glow': game.c1 }}
    onMouseEnter={() => setActive(true)}
    onMouseMove={tilt}
    onMouseLeave={reset}
    onFocus={() => setActive(true)}
    onBlur={() => setActive(false)}
  >
    <Link to={`/games/${game.slug}`} className="cover" style={{ '--c1': game.c1, '--c2': game.c2 }} aria-label={`View ${game.title} details`}>
      <div role="img" aria-label={`${game.title} inspired 3D game artwork`}><GameArtwork slug={game.slug} active={active} /></div>
      <span className="cover-title">{game.title}</span>
      <span className="cover-index">NEXORA / {game.cat}</span>
    </Link>
    <div className="cbody">
      <h3><Link to={`/games/${game.slug}`}>{game.title}</Link></h3>
      <p className="mut">{game.genre} / {game.platforms.join(', ')}</p>
      <div className="row game-rating"><span className="rate"><Star size={14} /> {game.rating}</span></div>
      <div className="game-card-actions">
        <Link className="game-details-link" to={`/games/${game.slug}`}>View details</Link>
        <a className="game-play-btn" href={game.launchUrl} target={game.launchUrl.startsWith('steam:') ? undefined : '_blank'} rel="noopener noreferrer" title={game.playNote} aria-label={`${game.playLabel}: ${game.title}`}>
          <Play size={14} fill="currentColor" /> {game.playLabel}
        </a>
      </div>
    </div>
  </article>
}
