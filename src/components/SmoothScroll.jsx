import { useEffect } from 'react'; import { useLocation } from 'react-router-dom'; import Lenis from 'lenis'; import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger); let lenis
export default function SmoothScroll({children}){ const {pathname}=useLocation()
  useEffect(()=>{ if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    lenis=new Lenis({lerp:.1}); lenis.on('scroll',ScrollTrigger.update); const tick=t=>lenis.raf(t*1000); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0)
    return ()=>{ gsap.ticker.remove(tick); lenis.destroy(); lenis=null } },[])
  useEffect(()=>{ lenis?lenis.scrollTo(0,{immediate:true}):window.scrollTo(0,0); const t=setTimeout(()=>ScrollTrigger.refresh(),150); return ()=>clearTimeout(t) },[pathname])
  return <>{children}</> }
