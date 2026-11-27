import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'

function ArenaObjects() {
  const group = useRef()
  const rings = useRef()
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches

  useFrame(({ clock }, dt) => {
    if (!group.current || reducedMotion) return
    const scroll = window.scrollY || 0
    group.current.rotation.y += dt * .025
    group.current.position.y = Math.sin(clock.elapsedTime * .24) * .08 - (scroll % 900) * .00012
    if (rings.current) rings.current.rotation.z += dt * .018
  })

  return <>
    <group ref={group}>
      <mesh position={[-4.4, 1.6, -2.5]} rotation={[.45, .2, -.25]}>
        <icosahedronGeometry args={[.8, 1]} />
        <meshStandardMaterial color="#39246a" emissive="#492080" emissiveIntensity={.5} metalness={.7} roughness={.25} wireframe />
      </mesh>
      <mesh position={[4.5, -1.4, -3]} rotation={[.2, .4, .3]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#123d52" emissive="#07506a" emissiveIntensity={.65} metalness={.7} roughness={.2} wireframe />
      </mesh>
      <mesh position={[-3.4, -2.1, -1]} rotation={[.5, .3, .4]}>
        <torusKnotGeometry args={[.58, .025, 90, 8, 2, 3]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={.56} />
      </mesh>
      <mesh position={[3.4, 2, -1.5]} rotation={[.2, .4, -.3]}>
        <torusGeometry args={[.72, .022, 8, 64]} />
        <meshBasicMaterial color="#00cce8" transparent opacity={.58} />
      </mesh>
      <group ref={rings} position={[0, 0, -4]}>
        <mesh rotation={[Math.PI / 2.6, 0, 0]}><torusGeometry args={[5.8, .012, 6, 120]} /><meshBasicMaterial color="#7350bd" transparent opacity={.28} /></mesh>
        <mesh rotation={[Math.PI / 2.6, 0, .45]}><torusGeometry args={[7.2, .01, 6, 120]} /><meshBasicMaterial color="#1c91a6" transparent opacity={.2} /></mesh>
      </group>
    </group>
    <Sparkles count={55} scale={[13, 8, 5]} size={1.5} speed={reducedMotion ? 0 : .18} color="#9b8bff" opacity={.55} />
  </>
}

export default function GameBackdrop() {
  const root = useRef(null)
  const [active, setActive] = useState(false)
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (!root.current) return
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: '120px' })
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [])

  return <div className="game-backdrop" ref={root} aria-hidden="true">
    <Canvas dpr={[1, 1.25]} frameloop={active && !reducedMotion ? 'always' : 'demand'} camera={{ position: [0, 0, 9], fov: 48 }} gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}>
      <ambientLight intensity={.55} />
      <pointLight position={[-4, 2, 3]} color="#a855f7" intensity={20} />
      <pointLight position={[4, -1, 2]} color="#00cfe8" intensity={16} />
      <ArenaObjects />
    </Canvas>
  </div>
}
