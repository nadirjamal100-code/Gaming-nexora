import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Float, Sparkles } from '@react-three/drei'

const Armor = ({ color = '#354456', metalness = .72, roughness = .3 }) =>
  <meshStandardMaterial color={color} metalness={metalness} roughness={roughness} />

function Soldier() {
  const rig = useRef()

  useFrame(({ pointer }, dt) => {
    if (!rig.current) return
    const k = Math.min(1, dt * 3)
    rig.current.rotation.y += (pointer.x * .36 - rig.current.rotation.y) * k
    rig.current.rotation.x += (-pointer.y * .12 - rig.current.rotation.x) * k
  })

  return <Float speed={1.15} floatIntensity={.22} rotationIntensity={.04}>
    <group ref={rig} position={[.15, -.1, 0]} rotation={[0, -.12, 0]} scale={1.22}>
      {/* backpack and torso */}
      <mesh position={[0, .06, -.28]}><boxGeometry args={[.72, 1.08, .38]} /><Armor color="#171e26" /></mesh>
      <mesh position={[0, -.02, 0]}><capsuleGeometry args={[.43, .65, 8, 16]} /><Armor color="#455361" /></mesh>
      <mesh position={[0, .02, .37]}><boxGeometry args={[.64, .55, .08]} /><Armor color="#74818a" metalness={.8} /></mesh>
      <mesh position={[0, -.35, .43]}><boxGeometry args={[.42, .12, .07]} /><meshStandardMaterial color="#ff9d1a" emissive="#ff6a00" emissiveIntensity={2} /></mesh>

      {/* neck and helmet */}
      <mesh position={[0, .63, .02]}><cylinderGeometry args={[.16, .2, .26, 12]} /><Armor color="#344353" /></mesh>
      <mesh position={[0, .94, .03]}><sphereGeometry args={[.39, 24, 20]} /><Armor color="#69788a" /></mesh>
      <mesh position={[0, 1.12, .04]}><boxGeometry args={[.68, .18, .55]} /><Armor color="#455466" /></mesh>
      <mesh position={[0, .91, .365]}><boxGeometry args={[.43, .13, .06]} /><meshStandardMaterial color="#ffb52e" emissive="#ff6a00" emissiveIntensity={3} /></mesh>
      <mesh position={[0, 1.36, .02]}><cylinderGeometry args={[.07, .07, .22, 8]} /><meshStandardMaterial color="#ff9d1a" emissive="#ff6a00" emissiveIntensity={1.8} /></mesh>

      {/* shoulder plates */}
      {[-1, 1].map(side => <group key={side} position={[side * .59, .34, 0]}>
        <mesh><sphereGeometry args={[.28, 16, 12]} /><Armor color={side < 0 ? '#46545f' : '#75818a'} /></mesh>
        <mesh position={[0, -.05, .16]}><boxGeometry args={[.32, .15, .12]} /><Armor color="#293849" /></mesh>
        {/* upper arm, gauntlet */}
        <mesh position={[0, -.39, .03]} rotation={[0, 0, side * -.12]}><capsuleGeometry args={[.15, .48, 6, 12]} /><Armor color="#39495b" /></mesh>
        <mesh position={[0, -.7, .1]}><boxGeometry args={[.25, .28, .25]} /><Armor color="#758295" /></mesh>
      </group>)}

      {/* armored legs */}
      {[-1, 1].map(side => <group key={`leg-${side}`} position={[side * .23, -.64, 0]}>
        <mesh position={[0, -.3, 0]}><capsuleGeometry args={[.19, .48, 6, 12]} /><Armor color="#39485a" /></mesh>
        <mesh position={[0, -.63, .08]}><boxGeometry args={[.31, .2, .37]} /><Armor color="#728095" /></mesh>
        <mesh position={[0, -.8, .16]}><boxGeometry args={[.34, .13, .48]} /><Armor color="#202b36" /></mesh>
      </group>)}

      {/* compact sci-fi rifle carried across the chest */}
      <group position={[.34, -.05, .57]} rotation={[.12, 0, -.42]}>
        <mesh><boxGeometry args={[.17, .88, .17]} /><Armor color="#202a35" /></mesh>
        <mesh position={[0, .23, .02]}><boxGeometry args={[.23, .38, .2]} /><Armor color="#66758a" /></mesh>
        <mesh position={[0, .56, .02]}><cylinderGeometry args={[.035, .035, .55, 8]} rotation={[Math.PI / 2, 0, 0]} /><Armor color="#9aa6b6" /></mesh>
        <mesh position={[0, .26, .12]}><boxGeometry args={[.1, .1, .04]} /><meshStandardMaterial color="#ff9d1a" emissive="#ff6a00" emissiveIntensity={1.8} /></mesh>
      </group>

      {/* small armor details */}
      {[-1, 1].map(side => <mesh key={`knee-${side}`} position={[side * .23, -1.24, .18]}>
        <boxGeometry args={[.23, .19, .12]} /><Armor color="#db7a19" />
      </mesh>)}
    </group>
  </Float>
}

export default function HeroScene({ mobile }) {
  return <Canvas dpr={[1, mobile ? 1.25 : 2]} camera={{ position: [0, 0, 5.6], fov: 42 }} gl={{ antialias: !mobile, powerPreference: 'high-performance' }}>
    <ambientLight intensity={.5} />
    <pointLight position={[3, 3, 4]} color="#ff9d1a" intensity={48} />
    <pointLight position={[-3, 0, 3]} color="#72c6e8" intensity={36} />
    <spotLight position={[0, 5, 2]} color="#e5f4ff" intensity={42} angle={.6} penumbra={.8} />
    <Soldier />
    <mesh rotation={[Math.PI / 2.3, 0, 0]} position={[0, 0, -1.3]}>
      <torusGeometry args={[1.85, .012, 8, 100]} />
      <meshBasicMaterial color="#ff9d1a" transparent opacity={.55} />
    </mesh>
    <Sparkles count={mobile ? 28 : 70} scale={7} size={2} speed={.3} color="#ffb52e" />
    {!mobile && <ContactShadows position={[0, -1.8, 0]} opacity={.35} blur={2.5} />}
    <Environment preset="city" />
  </Canvas>
}
