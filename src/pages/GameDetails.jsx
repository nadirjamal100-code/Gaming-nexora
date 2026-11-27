import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Play } from 'lucide-react'
import GameCard from '../components/GameCard.jsx'
import { games } from '../data/games.js'

export default function GameDetails() {
  const { slug } = useParams()
  const game = games.find(item => item.slug === slug)

  useEffect(() => {
    document.title = game ? `${game.title} – NEXORA` : 'Not found – NEXORA'
  }, [game])

  if (!game) return <section className="wrap pad top"><h1>Game not found</h1><Link className="btn" to="/games">Back to games</Link></section>

  const related = [...games.filter(item => item.slug !== game.slug && item.cat === game.cat), ...games.filter(item => item.slug !== game.slug && item.cat !== game.cat)].slice(0, 3)

  return <>
    <div className="dhero" style={{ '--c1': game.c1, '--c2': game.c2 }}>
      <div className="wrap">
        <Link className="link" to="/games">Back to games</Link>
        <h1>{game.title}</h1>
        <p className="mut">{game.genre} / {game.year} / Rated {game.rating}/5</p>
      </div>
    </div>
    <section className="wrap pad">
      <p className="lead">{game.desc}</p>
      <p className="mut">Platforms: {game.platforms.join(', ')}</p>
      <div className="detail-play">
        <a className="game-play-btn" href={game.launchUrl} target={game.launchUrl.startsWith('steam:') ? undefined : '_blank'} rel="noopener noreferrer">
          <Play size={16} fill="currentColor" /> {game.playLabel}
        </a>
        <p className="mut">{game.playNote}</p>
        {game.launchUrl.startsWith('steam:') && <a className="game-store-link" href={game.playUrl} target="_blank" rel="noopener noreferrer">Open Steam page</a>}
      </div>
      <h2 style={{ marginTop: 64 }}>Related games</h2>
      <div className="gamegrid">{related.map(item => <GameCard key={item.slug} game={item} />)}</div>
    </section>
  </>
}
