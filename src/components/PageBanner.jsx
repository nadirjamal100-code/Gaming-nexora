import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const videos = {
  games: 'https://videos.pexels.com/video-files/28615170/12433560_3840_2160_25fps.mp4#t=0,15',
  categories: 'https://videos.pexels.com/video-files/33074488/14098307_3840_2160_25fps.mp4',
}

export default function PageBanner({ type, code, eyebrow, title, description }) {
  const [reducedMotion, setReducedMotion] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(media.matches)
    update()
    media.addEventListener?.('change', update)
    return () => media.removeEventListener?.('change', update)
  }, [])

  return <section className={`archive-hero archive-hero-${type}`}>
    <video className="archive-video" autoPlay={!reducedMotion} muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1}>
      <source src={videos[type]} type="video/mp4" />
    </video>
    <div className="archive-shade" aria-hidden="true" />
    <div className="archive-circuit" aria-hidden="true"><i /><i /><i /></div>
    <div className="wrap archive-inner">
      <div className="archive-copy">
        <span className="archive-eyebrow"><i /> {eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
        <Link className="archive-link" to={type === 'games' ? '/categories' : '/games'}>
          {type === 'games' ? 'Browse categories' : 'Explore games'} <span aria-hidden="true">â†—</span>
        </Link>
      </div>
    </div>
    <span className="archive-index" aria-hidden="true">{code}</span>
    <span className="archive-bottomline" aria-hidden="true">NEXORA GAME UNIVERSE <i>â—†</i> PLAYER ONE, YOUR NEXT WORLD AWAITS</span>
  </section>
}





