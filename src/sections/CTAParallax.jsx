import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, RoundedBox, Sparkles } from '@react-three/drei'

function Controller() {
  return <group>
    <mesh><RoundedBox args={[2.35, .92, .42]} radius={.3} smoothness={6}><meshStandardMaterial color="#30364d" metalness={.72} roughness={.24} /></RoundedBox></mesh>
    {[-1, 1].map(side => <group key={side} position={[side * .92, -.27, 0]} rotation={[0, 0, side * -.38]}>
      <mesh><capsuleGeometry args={[.3, .72, 8, 16]} /><meshStandardMaterial color="#252b3c" metalness={.58} roughness={.3} /></mesh>
      <mesh position={[0, -.42, .04]}><sphereGeometry args={[.22, 16, 12]} /><meshStandardMaterial color="#252b3c" metalness={.55} roughness={.32} /></mesh>
    </group>)}
    {/* D-pad */}
    <group position={[-.72, .02, .25]}>
      <mesh><boxGeometry args={[.16, .48, .08]} /><meshStandardMaterial color="#121824" metalness={.35} /></mesh>
      <mesh><boxGeometry args={[.48, .16, .08]} /><meshStandardMaterial color="#121824" metalness={.35} /></mesh>
    </group>
    {/* twin analog sticks */}
    {[-.34, .32].map(x => <group key={x} position={[x, -.23, .27]}>
      <mesh position={[0, 0, -.09]}><cylinderGeometry args={[.16, .18, .12, 20]} /><meshStandardMaterial color="#161b28" metalness={.55} /></mesh>
      <mesh><cylinderGeometry args={[.11, .13, .12, 20]} /><meshStandardMaterial color="#68718b" metalness={.75} roughness={.2} /></mesh>
    </group>)}
    {/* illuminated action buttons */}
    {[[.62, .17, '#ff526c'], [.87, -.02, '#7a62ff'], [.37, -.02, '#44d7ff'], [.62, -.2, '#ffc144']].map(([x, y, color]) => <mesh key={`${x}-${y}`} position={[x, y, .27]}>
      <sphereGeometry args={[.105, 16, 12]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.6} toneMapped={false} />
    </mesh>)}
    {/* shoulder buttons */}
    {[-.75, .75].map(x => <mesh key={x} position={[x, .49, 0]} rotation={[0, 0, x > 0 ? -.15 : .15]}>
      <boxGeometry args={[.68, .1, .32]} /><meshStandardMaterial color="#626c8b" metalness={.8} roughness={.24} />
    </mesh>)}
    <mesh position={[0, .25, .24]}><boxGeometry args={[.35, .055, .025]} /><meshBasicMaterial color="#7c68ff" /></mesh>
  </group>
}

function World({ targetRef, contentRef, reducedMotion, active }) {
  const far = useRef(), mid = useRef(), near = useRef(), pad = useRef()

  useFrame(({ clock, pointer }, dt) => {
    if (reducedMotion || !active) return
    const bounds = targetRef.current?.getBoundingClientRect()
    const height = window.innerHeight || 1
    const progress = bounds ? Math.max(0, Math.min(1, (height - bounds.top) / (height + bounds.height))) : 0
    const ease = Math.min(1, dt * 2.4)
    if (contentRef.current) contentRef.current.style.transform = `translate3d(0, ${(0.5 - progress) * 28}px, 0)`

    if (far.current) {
      far.current.position.y += ((.7 - progress * 1.4) - far.current.position.y) * ease
      far.current.rotation.y += dt * .035
    }
    if (mid.current) {
      mid.current.position.y += ((.3 - progress * 2.8) - mid.current.position.y) * ease
      mid.current.rotation.y += dt * .08
    }
    if (near.current) {
      near.current.position.y += ((-.2 - progress * 4.1) - near.current.position.y) * ease
    }
    if (pad.current) {
      pad.current.rotation.y += ((pointer.x * .2 + Math.sin(clock.elapsedTime * .45) * .08) - pad.current.rotation.y) * ease
      pad.current.rotation.x += ((-.12 - pointer.y * .08) - pad.current.rotation.x) * ease
      pad.current.position.y = -.35 - progress * 1.35 + Math.sin(clock.elapsedTime * .8) * .08
    }
  })

  return <>
    <group ref={far}>
      <mesh position={[-4.4, 1, -2.8]} rotation={[.3, .2, -.3]}><torusGeometry args={[1.5, .025, 8, 72]} /><meshBasicMaterial color="#7b68ff" transparent opacity={.62} /></mesh>
      <mesh position={[4.2, -1.5, -3]} rotation={[.4, -.2, .3]}><torusGeometry args={[1.9, .022, 8, 72]} /><meshBasicMaterial color="#36d8ef" transparent opacity={.52} /></mesh>
      <mesh position={[-4.4, 1, -2.8]}><icosahedronGeometry args={[.46, 1]} /><meshStandardMaterial color="#6d58da" metalness={.75} roughness={.22} emissive="#30236d" emissiveIntensity={.6} /></mesh>
      <mesh position={[4.2, -1.5, -3]}><octahedronGeometry args={[.62, 0]} /><meshStandardMaterial color="#3cbfd2" metalness={.72} roughness={.2} emissive="#126575" emissiveIntensity={.55} /></mesh>
    </group>
    <group ref={mid}>
      <mesh position={[-3.3, -.1, -1.5]} rotation={[.45, .3, .1]}><torusGeometry args={[.82, .018, 8, 64]} /><meshBasicMaterial color="#ffc04a" transparent opacity={.7} /></mesh>
      <mesh position={[3.45, 1.1, -1.6]} rotation={[.2, .55, -.3]}><torusGeometry args={[.68, .018, 8, 64]} /><meshBasicMaterial color="#a65cff" transparent opacity={.76} /></mesh>
      <mesh position={[-3.3, -.1, -1.5]} rotation={[0, 0, .3]}><dodecahedronGeometry args={[.38, 0]} /><meshStandardMaterial color="#ffac36" metalness={.78} roughness={.22} emissive="#8b4210" emissiveIntensity={.55} /></mesh>
      <mesh position={[3.45, 1.1, -1.6]}><boxGeometry args={[.5, .5, .5]} /><meshStandardMaterial color="#9654ed" metalness={.75} roughness={.18} emissive="#48237a" emissiveIntensity={.6} /></mesh>
    </group>
    <group ref={near}>
      <mesh position={[-5, -1, 1]} rotation={[.25, .4, -.3]}><torusGeometry args={[.48, .014, 8, 48]} /><meshBasicMaterial color="#3be3dd" transparent opacity={.62} /></mesh>
      <mesh position={[5, 1.1, .4]} rotation={[-.3, .3, .4]}><torusGeometry args={[.56, .014, 8, 48]} /><meshBasicMaterial color="#ff8b55" transparent opacity={.65} /></mesh>
      <mesh position={[-5, -1, 1]}><boxGeometry args={[.42, .42, .42]} /><meshStandardMaterial color="#1bbfb9" metalness={.72} roughness={.22} /></mesh>
      <mesh position={[5, 1.1, .4]}><tetrahedronGeometry args={[.48, 0]} /><meshStandardMaterial color="#ff8056" metalness={.64} roughness={.2} /></mesh>
    </group>
    <group ref={pad} position={[0, 0, .35]}>
      <Float speed={.8} floatIntensity={.12} rotationIntensity={.025}>
        <group scale={1.8}><Controller /></group>
      </Float>
    </group>
    <Sparkles count={reducedMotion ? 18 : 70} scale={[12, 7, 6]} size={2.2} speed={reducedMotion ? 0 : .22} color="#d7c6ff" />
  </>
}

export default function CTAParallax({ targetRef, contentRef }) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (!targetRef.current) return
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0 })
    observer.observe(targetRef.current)
    return () => observer.disconnect()
  }, [targetRef])

  return <Canvas dpr={[1, 1.5]} frameloop={!reducedMotion && active ? 'always' : 'demand'} camera={{ position: [0, 0, 8], fov: 42 }} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}>
    <ambientLight intensity={.8} />
    <pointLight position={[0, 3, 4]} color="#9f72ff" intensity={42} />
    <pointLight position={[-4, 1, 3]} color="#36d8ef" intensity={28} />
    <pointLight position={[4, -2, 2]} color="#ff9d42" intensity={18} />
    <World targetRef={targetRef} contentRef={contentRef} reducedMotion={reducedMotion} active={active} />
  </Canvas>
}
