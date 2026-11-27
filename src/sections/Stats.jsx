import { useEffect, useRef } from 'react'; import gsap from 'gsap'
const S=[[500,'+','Games'],[250,'K+','Active players'],[120,'+','Tournaments'],[50,'+','Gaming partners']]
export default function Stats(){ const r=useRef()
  useEffect(()=>{ const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches; const ctx=gsap.context(()=>{ r.current.querySelectorAll('[data-n]').forEach(el=>{ const n=+el.dataset.n,o={v:reduce?n:0},set=()=>{el.firstChild.textContent=Math.round(o.v)}; set()
      if(!reduce) gsap.to(o,{v:n,duration:2,ease:'power2.out',onUpdate:set,scrollTrigger:{trigger:el,start:'top 90%',once:true}}) }) },r); return ()=>ctx.revert() },[])
  return <section className="wrap pad" ref={r}><div className="stats">{S.map(([n,s,l])=><div key={l}><b data-n={n}><span>0</span>{s}</b><p className="mut">{l}</p></div>)}</div></section> }
