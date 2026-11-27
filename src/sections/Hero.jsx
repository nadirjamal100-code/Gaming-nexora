import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import '../styles/robot.css'

const HeroScene = lazy(() => import('../three/HeroScene.jsx'))

const codeAlphabet = 'NEXORA SYSTEM ARMORED UNIT COMBAT DEFENSE ACTIVE'
const codePattern = Array.from({ length: 1100 }, (_, i) => codeAlphabet[(i * 7 + i * i) % codeAlphabet.length]).join('')

export default function Hero() {
  const root = useRef()
  const [mobile] = useState(() => matchMedia('(max-width: 768px)').matches)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.rb-title', { opacity: 0, duration: .9 })
        .from('.rb-circuit path', { strokeDashoffset: 1, duration: 1.2, stagger: .08 }, 0)
        .from('.rb-fade', { opacity: 0, y: 24, duration: .7, stagger: .1 }, '-=.5')
    }, root)
    return () => ctx.revert()
  }, [])

  return <section className="rb-hero" ref={root}>
    <div className="rb-code" aria-hidden="true">{codePattern}</div>

    <svg className="rb-circuit" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
      <path pathLength="1" strokeDasharray="1" d="M0 250 L120 250 L190 330 L520 330" />
      <path pathLength="1" strokeDasharray="1" d="M1600 180 L1480 180 L1440 240 L1180 240 L1130 300" />
      <path pathLength="1" strokeDasharray="1" d="M0 640 L110 640 L170 700 L170 880" />
      <path pathLength="1" strokeDasharray="1" d="M1600 560 L1500 560 L1460 600 L1460 700" />
      <path pathLength="1" strokeDasharray="1" d="M330 130 L330 210 L400 280" />
    </svg>

    <h1 className="rb-title">NEXORA</h1>
    <p className="sr-only">Level up your gaming experience. Discover legendary games, compete with elite players, and explore a universe built for true gaming enthusiasts.</p>
    <div className="rb-ghost" aria-hidden="true">007</div>

    <div className="rb-3d" aria-hidden="true">
      <Suspense fallback={null}><HeroScene mobile={mobile} /></Suspense>
    </div>

    <div className="rb-unit-label rb-fade" aria-hidden="true"><b>COMBAT UNIT</b><span>NEXORA GAME UNIVERSE</span></div>

    <div className="rb-card rb-fade">
      <span>Enter the next dimension</span>
      <h2>Level up your gaming experience.</h2>
      <div className="rb-card-cta">
        <Link to="/games" className="rb-btn">Explore Games</Link>
        <Link to="/categories" className="rb-btn ghost">Categories</Link>
      </div>
    </div>
  </section>
}


