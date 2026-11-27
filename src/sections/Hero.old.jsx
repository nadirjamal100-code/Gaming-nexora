import { lazy, Suspense, useEffect, useRef, useState } from 'react'; import { Link } from 'react-router-dom'; import gsap from 'gsap'
const HeroScene=lazy(()=>import('../three/HeroScene.jsx'))
export default function Hero(){ const root=useRef(), [mobile]=useState(()=>matchMedia('(max-width: 768px)').matches)
  useEffect(()=>{ if(matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx=gsap.context(()=>{ gsap.timeline({defaults:{ease:'power3.out'}}).from('.h-label',{y:20,opacity:0,duration:.6}).from('.h-line',{yPercent:110,duration:.9,stagger:.12},'-=.3').from('.h-sub,.h-cta',{y:24,opacity:0,duration:.7,stagger:.12},'-=.5').from('.h-stat',{opacity:0,y:20,stagger:.1},'-=.4') },root); return ()=>ctx.revert() },[])
  return <section className="hero" ref={root}><div className="grid-bg"/><div className="hero-word" aria-hidden="true">NEXORA</div>
    <div className="hero-corner hero-corner-a"/><div className="hero-corner hero-corner-b"/>
    <div className="wrap hero-in"><div className="hero-copy">
      <p className="h-label"><span className="status-dot"/> Enter the next dimension</p>
      <h1><span className="mask"><span className="h-line">Level up your</span></span><span className="mask"><span className="h-line">gaming experience.</span></span></h1>
      <p className="h-sub mut">Discover legendary games, compete with elite players, and explore a universe built for true gaming enthusiasts.</p>
      <div className="h-cta row gap"><Link className="btn" to="/games">Explore Games</Link><Link className="btn ghost" to="/categories">Browse Categories</Link></div>
      <dl className="stats-mini">{[['500+','Games'],['250K+','Players'],['120+','Tournaments']].map(([n,l])=><div className="h-stat" key={l}><dt>{n}</dt><dd className="mut">{l}</dd></div>)}</dl>
    </div>
    <div className="hero-visual"><div className="hero-3d" aria-hidden="true"><Suspense fallback={null}><HeroScene mobile={mobile}/></Suspense></div>
      <div className="hero-readout readout-top"><span>COMBAT CLASS</span><b>NX-07 / TITAN</b><i>ARMOR <strong>98%</strong></i></div>
      <div className="hero-readout readout-bottom"><span><em/> SYSTEM ONLINE</span><b>READY FOR DEPLOYMENT</b><i>POWER <strong>100%</strong></i></div>
      <div className="hero-crosshair" aria-hidden="true">＋</div>
    </div></div></section> }
