import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import Hero from '../sections/Hero.jsx'
import Stats from '../sections/Stats.jsx'
import Reveal from '../sections/Reveal.jsx'
import GameCard from '../components/GameCard.jsx'
import { games } from '../data/games.js'
import CTAParallax from '../sections/CTAParallax.jsx'
import GameBackdrop from '../sections/GameBackdrop.jsx'

export default function Home() {
  const ctaRef = useRef()
  const ctaContentRef = useRef()
  useEffect(() => {
    document.title = 'NEXORA – Ultimate Gaming Universe'
    const progress = gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .3 } })
    return () => { progress.scrollTrigger?.kill(); progress.kill() }
  }, [])

  return <>
    <div className="progress" />
    <Hero />
    <div className="home-middle">
      <GameBackdrop />
      <section className="wrap pad">
        <h2>Explore our universe</h2>
        <p className="mut sub">Discover the games everyone is talking about.</p>
        <Reveal className="gamegrid">{games.slice(0, 4).map(game => <GameCard key={game.slug} game={game} />)}</Reveal>
      </section>
      <section className="wrap pad">
        <h2>Find your next adventure</h2>
        <p className="mut sub">Pick your next world to explore.</p>
        <Reveal className="gamegrid">{games.slice(4, 8).map(game => <GameCard key={game.slug} game={game} />)}</Reveal>
      </section>
      <Stats />
    </div>
    <section className="cta" ref={ctaRef}>
      <div className="cta-world" aria-hidden="true"><CTAParallax targetRef={ctaRef} contentRef={ctaContentRef} /></div>
      <div className="cta-content" ref={ctaContentRef}>
        <h2>Your next level starts here.</h2>
        <p className="mut">Join a community of passionate gamers and experience gaming without limits.</p>
        <Link className="btn" to="/games">Explore Games</Link>
      </div>
    </section>
  </>
}
