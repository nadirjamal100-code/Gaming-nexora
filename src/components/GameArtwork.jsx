import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'

function Wheel({ position }) {
  return <mesh position={position} rotation={[0, 0, Math.PI / 2]}>
    <torusGeometry args={[.23, .075, 8, 20]} />
    <meshStandardMaterial color="#111820" metalness={.65} roughness={.3} />
  </mesh>
}

function Artwork({ slug }) {
  switch (slug) {
    case 'cyberpunk-2077':
      return <group rotation={[.12, -.28, -.08]}>
        <mesh position={[0, -.05, 0]}><boxGeometry args={[1.2, .3, .4]} /><meshStandardMaterial color="#172230" metalness={.75} roughness={.22} /></mesh>
        <mesh position={[.05, .17, 0]} rotation={[0, 0, -.12]}><boxGeometry args={[.54, .27, .34]} /><meshStandardMaterial color="#6e28c7" metalness={.5} emissive="#3b0875" emissiveIntensity={.8} /></mesh>
        <mesh position={[.05, .12, .22]}><boxGeometry args={[.46, .045, .025]} /><meshBasicMaterial color="#00e5ff" /></mesh>
        <Wheel position={[-.43, -.28, 0]} /><Wheel position={[.46, -.28, 0]} />
        <mesh position={[-.62, .05, 0]} rotation={[0, 0, .5]}><cylinderGeometry args={[.025, .025, .28, 8]} /><meshStandardMaterial color="#9caab9" metalness={.8} /></mesh>
      </group>
    case 'elden-ring':
      return <group rotation={[.04, .25, -.16]}>
        <mesh rotation={[.2, -.12, .2]}><torusGeometry args={[.72, .075, 12, 64]} /><meshStandardMaterial color="#f2b947" metalness={.85} roughness={.2} emissive="#a35a0a" emissiveIntensity={.4} /></mesh>
        <mesh position={[.18, -.02, .24]} rotation={[0, 0, -.18]}><boxGeometry args={[.075, 1.28, .065]} /><meshStandardMaterial color="#d7e2e8" metalness={.9} roughness={.18} /></mesh>
        <mesh position={[.18, .65, .24]} rotation={[0, 0, -.18]}><coneGeometry args={[.06, .22, 4]} /><meshStandardMaterial color="#d7e2e8" metalness={.8} /></mesh>
        <mesh position={[.18, -.42, .24]}><boxGeometry args={[.3, .08, .12]} /><meshStandardMaterial color="#8b5c2d" metalness={.5} /></mesh>
      </group>
    case 'call-of-duty':
      return <group rotation={[.05, -.3, .08]}>
        <mesh position={[0, .05, 0]}><sphereGeometry args={[.58, 20, 14, 0, Math.PI * 2, 0, Math.PI * .55]} /><meshStandardMaterial color="#63715a" metalness={.4} roughness={.45} /></mesh>
        <mesh position={[0, -.03, .48]}><boxGeometry args={[.77, .18, .12]} /><meshStandardMaterial color="#9aa18a" metalness={.55} roughness={.32} /></mesh>
        <mesh position={[0, -.16, .44]}><boxGeometry args={[.44, .1, .05]} /><meshStandardMaterial color="#151d20" metalness={.2} roughness={.28} /></mesh>
        <mesh position={[-.34, -.18, .13]}><boxGeometry args={[.18, .18, .24]} /><meshStandardMaterial color="#303a35" metalness={.55} /></mesh>
        <mesh position={[.34, -.18, .13]}><boxGeometry args={[.18, .18, .24]} /><meshStandardMaterial color="#303a35" metalness={.55} /></mesh>
      </group>
    case 'god-of-war':
      return <group rotation={[.02, .28, -.42]}>
        <mesh position={[0, 0, -.04]}><cylinderGeometry args={[.055, .075, 1.5, 10]} /><meshStandardMaterial color="#5b3b2c" roughness={.7} /></mesh>
        <mesh position={[0, .48, 0]}><boxGeometry args={[.36, .16, .18]} /><meshStandardMaterial color="#8c633e" metalness={.6} /></mesh>
        <mesh position={[0, .72, 0]} rotation={[0, 0, .25]}><octahedronGeometry args={[.38, 0]} /><meshStandardMaterial color="#9bd8e9" metalness={.75} roughness={.18} emissive="#1b718f" emissiveIntensity={.4} /></mesh>
        <mesh position={[-.34, .68, 0]} rotation={[0, 0, -.18]}><boxGeometry args={[.3, .52, .12]} /><meshStandardMaterial color="#a8dce9" metalness={.8} roughness={.2} /></mesh>
      </group>
    case 'valorant':
      return <group rotation={[.2, -.35, -.18]}>
        <mesh><dodecahedronGeometry args={[.67, 1]} /><meshStandardMaterial color="#eb476b" metalness={.58} roughness={.22} emissive="#8f133d" emissiveIntensity={.7} /></mesh>
        <mesh rotation={[.8, .4, .2]}><torusGeometry args={[.94, .026, 8, 48]} /><meshBasicMaterial color="#ffb2c8" /></mesh>
        <mesh position={[.72, -.52, .1]} rotation={[0, 0, -.65]}><boxGeometry args={[.12, .72, .11]} /><meshStandardMaterial color="#d8e1eb" metalness={.88} roughness={.18} /></mesh>
        <mesh position={[.72, -.9, .1]}><boxGeometry args={[.22, .18, .16]} /><meshStandardMaterial color="#272e3a" metalness={.7} /></mesh>
      </group>
    case 'fortnite':
      return <group rotation={[.1, -.35, -.1]}>
        <mesh position={[0, -.1, 0]}><boxGeometry args={[1.05, .78, .7]} /><meshStandardMaterial color="#2878e8" metalness={.42} roughness={.3} /></mesh>
        <mesh position={[0, .32, 0]}><boxGeometry args={[1.12, .2, .76]} /><meshStandardMaterial color="#48a2ff" metalness={.38} roughness={.25} /></mesh>
        <mesh position={[0, .02, .37]}><boxGeometry args={[.43, .23, .035]} /><meshStandardMaterial color="#f3bd47" metalness={.5} emissive="#bd6f09" emissiveIntensity={.45} /></mesh>
        {[-.28, .28].map(x => <mesh key={x} position={[x, -.12, .405]}><sphereGeometry args={[.065, 10, 10]} /><meshStandardMaterial color="#fff0a1" metalness={.6} emissive="#e29b28" /></mesh>)}
      </group>
    case 'forza-horizon-5':
      return <group rotation={[.08, -.32, 0]}>
        <mesh position={[0, -.02, 0]}><boxGeometry args={[1.3, .32, .62]} /><meshStandardMaterial color="#ff7038" metalness={.55} roughness={.24} /></mesh>
        <mesh position={[.03, .2, 0]}><boxGeometry args={[.68, .27, .52]} /><meshStandardMaterial color="#f4a15e" metalness={.4} roughness={.22} /></mesh>
        <mesh position={[.04, .21, .27]}><boxGeometry args={[.49, .15, .025]} /><meshStandardMaterial color="#a8e5f0" metalness={.75} roughness={.16} /></mesh>
        {[-.42, .42].flatMap(x => [-.32, .32].map(z => <Wheel key={`${x}-${z}`} position={[x, -.25, z]} />))}
      </group>
    case 'resident-evil-4':
      return <group rotation={[.1, -.3, .1]}>
        <mesh><capsuleGeometry args={[.47, .8, 8, 18]} /><meshStandardMaterial color="#83908b" metalness={.28} roughness={.28} /></mesh>
        <mesh position={[0, .1, .43]}><boxGeometry args={[.55, .42, .08]} /><meshStandardMaterial color="#a8b1aa" metalness={.65} roughness={.2} /></mesh>
        <mesh position={[0, .12, .49]}><boxGeometry args={[.31, .12, .035]} /><meshStandardMaterial color="#ff4141" emissive="#cf1010" emissiveIntensity={2} /></mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.72, .025, 8, 48]} /><meshBasicMaterial color="#cf4039" /></mesh>
      </group>
    default:
      return <group rotation={[.12, -.35, .08]}>
        <mesh><icosahedronGeometry args={[.72, 1]} /><meshStandardMaterial color="#8e64d9" metalness={.65} roughness={.24} /></mesh>
        <mesh rotation={[.6, .2, .3]}><torusGeometry args={[1, .025, 8, 48]} /><meshBasicMaterial color="#ffc04a" /></mesh>
      </group>
  }
}

function AnimatedArtwork({ slug, active }) {
  const rig = useRef()
  useEffect(() => {
    if (!active && rig.current) {
      rig.current.rotation.set(0, 0, 0)
      rig.current.position.set(0, 0, 0)
      rig.current.scale.setScalar(1.3)
    }
  }, [active])
  useFrame(({ clock, pointer }, dt) => {
    if (!rig.current || !active) return
    const ease = Math.min(1, dt * 4)
    rig.current.rotation.y += ((.22 + pointer.x * .42 + Math.sin(clock.elapsedTime * .5) * .12) - rig.current.rotation.y) * ease
    rig.current.rotation.x += ((-.08 - pointer.y * .16) - rig.current.rotation.x) * ease
    rig.current.position.y = Math.sin(clock.elapsedTime * 1.8) * .055
    const scale = rig.current.scale.x + (1.42 - rig.current.scale.x) * ease
    rig.current.scale.setScalar(scale)
  })
  return <group ref={rig} scale={1.3}><Artwork slug={slug} /></group>
}

export default function GameArtwork({ slug, active }) {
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
  return <div className="game-art" ref={root} aria-hidden="true">
    {inView && <Canvas dpr={[1, mobile ? 1.25 : 2]} frameloop={animate ? 'always' : 'demand'} camera={{ position: [0, 0, 3.65], fov: 38 }} gl={{ alpha: true, antialias: !mobile, powerPreference: mobile ? 'low-power' : 'high-performance' }}>
      <ambientLight intensity={.8} />
      <pointLight position={[2, 2, 3]} intensity={48} color="#fff1cf" />
      <pointLight position={[-2, -1, 2]} intensity={24} color="#7b8dff" />
      <spotLight position={[0, 3, 2]} intensity={26} color="#ffffff" angle={.7} penumbra={1} />
      <AnimatedArtwork slug={slug} active={animate} />
      {animate && <Sparkles count={18} scale={3.1} size={2.2} speed={.35} color="#ffcf78" />}
    </Canvas>}
    <span className="art-kicker">HOVER TO ROTATE</span>
  </div>
}
