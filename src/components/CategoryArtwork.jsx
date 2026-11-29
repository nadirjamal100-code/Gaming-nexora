import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'

function GenreObject({ kind, active }) {
  const rig = useRef()
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
  useEffect(() => {
    if (!active && rig.current) rig.current.rotation.set(.08, -.22, -.08)
  }, [active])
  useFrame(({ clock, pointer }, dt) => {
    if (!active || reducedMotion || !rig.current) return
    const ease = Math.min(1, dt * 2.8)
    rig.current.rotation.y += ((.35 + pointer.x * .32 + Math.sin(clock.elapsedTime * .65) * .07) - rig.current.rotation.y) * ease
    rig.current.rotation.x += ((-.12 - pointer.y * .14) - rig.current.rotation.x) * ease
    rig.current.position.y = Math.sin(clock.elapsedTime * 1.8) * .08
  })

  const gold = '#ffc34a', cyan = '#42d9ed', purple = '#b875ff', dark = '#222a3a'
  return <group ref={rig} rotation={[.08, -.22, -.08]} scale={1.05}>
    {kind === 'action' && <group>
      <mesh rotation={[0, 0, -.62]}><boxGeometry args={[.16, 1.05, .12]} /><meshStandardMaterial color="#d7e5f2" metalness={.82} roughness={.2} /></mesh>
      <mesh rotation={[0, 0, -.62]} position={[0, -.48, 0]}><coneGeometry args={[.14, .28, 5]} /><meshStandardMaterial color={gold} metalness={.72} /></mesh>
      <mesh rotation={[0, 0, .62]}><boxGeometry args={[.12, .82, .1]} /><meshStandardMaterial color={purple} metalness={.75} emissive="#54227d" emissiveIntensity={.45} /></mesh>
    </group>}
    {kind === 'adventure' && <group>
      <mesh rotation={[.35, .2, .2]}><torusGeometry args={[.68, .065, 10, 48]} /><meshStandardMaterial color={gold} metalness={.85} roughness={.18} /></mesh>
      <mesh position={[0, .06, .12]} rotation={[0, 0, .3]}><coneGeometry args={[.2, .95, 4]} /><meshStandardMaterial color={cyan} metalness={.65} emissive="#087b8d" emissiveIntensity={.38} /></mesh>
      <mesh position={[0, -.24, .16]} rotation={[0, 0, Math.PI + .3]}><coneGeometry args={[.2, .58, 4]} /><meshStandardMaterial color="#f4efff" metalness={.7} /></mesh>
    </group>}
    {kind === 'rpg' && <group>
      <mesh rotation={[.2, .3, .1]}><octahedronGeometry args={[.68, 0]} /><meshStandardMaterial color={purple} metalness={.62} roughness={.16} emissive="#6927b8" emissiveIntensity={.85} /></mesh>
      <mesh position={[-.62, -.3, -.15]}><octahedronGeometry args={[.32, 0]} /><meshStandardMaterial color={cyan} metalness={.62} emissive="#087b8d" emissiveIntensity={.55} /></mesh>
      <mesh position={[.62, -.34, -.12]}><octahedronGeometry args={[.28, 0]} /><meshStandardMaterial color={gold} metalness={.62} emissive="#9b5410" emissiveIntensity={.55} /></mesh>
    </group>}
    {kind === 'fps' && <group>
      <mesh rotation={[Math.PI / 2.3, .2, 0]}><torusGeometry args={[.68, .055, 8, 48]} /><meshBasicMaterial color={cyan} /></mesh>
      <mesh><sphereGeometry args={[.39, 24, 20]} /><meshStandardMaterial color={dark} metalness={.78} roughness={.2} emissive="#073f53" emissiveIntensity={.5} /></mesh>
      {[[0, .92, .0], [0, -.92, .0], [.92, 0, .0], [-.92, 0, .0]].map(([x,y,z]) => <mesh key={`${x}${y}`} position={[x*.6,y*.6,z]}><boxGeometry args={[x ? .32 : .055, y ? .32 : .055, .06]} /><meshBasicMaterial color={gold} /></mesh>)}
    </group>}
    {kind === 'racing' && <group>
      <mesh rotation={[Math.PI / 2, .1, .2]}><torusGeometry args={[.62, .16, 14, 48]} /><meshStandardMaterial color={dark} metalness={.82} roughness={.22} /></mesh>
      <mesh position={[0, 0, .15]}><torusGeometry args={[.26, .045, 8, 32]} /><meshStandardMaterial color={gold} metalness={.85} /></mesh>
      <mesh position={[0, -.03, .1]}><cylinderGeometry args={[.07, .07, .35, 12]} /><meshStandardMaterial color={cyan} metalness={.72} /></mesh>
    </group>}
    {kind === 'sports' && <group>
      <mesh><dodecahedronGeometry args={[.67, 1]} /><meshStandardMaterial color="#ecf0f7" metalness={.25} roughness={.38} /></mesh>
      <mesh rotation={[.2, .5, .1]}><torusGeometry args={[.68, .025, 6, 36]} /><meshBasicMaterial color={cyan} /></mesh>
      <mesh position={[.3, .35, .52]}><circleGeometry args={[.14, 20]} /><meshBasicMaterial color={gold} /></mesh>
    </group>}
    {kind === 'strategy' && <group>
      <mesh position={[0, -.18, 0]}><cylinderGeometry args={[.43, .56, .2, 6]} /><meshStandardMaterial color={gold} metalness={.76} roughness={.22} /></mesh>
      <mesh position={[0, .18, 0]}><cylinderGeometry args={[.27, .34, .62, 6]} /><meshStandardMaterial color="#c9d5e5" metalness={.8} roughness={.2} /></mesh>
      <mesh position={[0, .55, 0]}><coneGeometry args={[.34, .25, 6]} /><meshStandardMaterial color={purple} metalness={.65} emissive="#41196c" emissiveIntensity={.55} /></mesh>
    </group>}
    {kind === 'horror' && <group>
      <mesh position={[0, .08, 0]}><sphereGeometry args={[.62, 24, 20, 0, Math.PI * 2, 0, Math.PI * .78]} /><meshStandardMaterial color="#c9d1d8" metalness={.3} roughness={.24} /></mesh>
      <mesh position={[-.22, -.04, .46]}><sphereGeometry args={[.075, 12, 10]} /><meshBasicMaterial color="#ff3d71" /></mesh>
      <mesh position={[.22, -.04, .46]}><sphereGeometry args={[.075, 12, 10]} /><meshBasicMaterial color="#ff3d71" /></mesh>
      <mesh position={[0, -.24, .42]}><torusGeometry args={[.68, .025, 6, 40]} /><meshBasicMaterial color="#ff3d71" /></mesh>
    </group>}
  </group>
}

export default function CategoryArtwork({ kind, active }) {
  const root = useRef(null)
  const mobile = matchMedia('(max-width: 768px)').matches
  const [inView, setInView] = useState(!mobile)
  useEffect(() => {
    if (!mobile || !root.current) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: '180px 0px' })
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [mobile])
  const animate = active && !matchMedia('(prefers-reduced-motion: reduce)').matches
  return <div className="cat-art" ref={root} aria-hidden="true">
    {inView && <Canvas dpr={[1, mobile ? 1.25 : 2]} frameloop={animate ? 'always' : 'demand'} camera={{ position: [0, 0, 3.4], fov: 38 }} gl={{ alpha: true, antialias: !mobile, powerPreference: mobile ? 'low-power' : 'high-performance' }}>
      <ambientLight intensity={.75} />
      <pointLight position={[2, 2, 3]} intensity={25} color="#fff1cf" />
      <pointLight position={[-2, -1, 2]} intensity={16} color="#7b8dff" />
      <GenreObject kind={kind} active={animate} />
      {animate && <Sparkles count={14} scale={3.4} size={1.8} speed={.3} color="#ffcf78" />}
    </Canvas>}
  </div>
}

