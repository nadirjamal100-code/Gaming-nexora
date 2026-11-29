import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Box3, Vector3 } from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Float, Sparkles, useAnimations, useGLTF } from '@react-three/drei'
import { RobotFallback } from '../components/ArtworkFallback.jsx'

const Dark = ({ c = '#1d2229' }) => <meshStandardMaterial color={c} metalness={.75} roughness={.38} />
const Steel = ({ c = '#7b8794' }) => <meshStandardMaterial color={c} metalness={.9} roughness={.28} />
const Glow = ({ i = 2.6 }) => <meshStandardMaterial color="#ffb52e" emissive="#ff6a00" emissiveIntensity={i} toneMapped={false} />
const Yellow = () => <meshStandardMaterial color="#f5c400" metalness={.35} roughness={.4} />
const sides = [-1, 1]

function Robot() {
  const rig = useRef()
  useFrame(({ pointer }, dt) => {
    if (!rig.current) return
    const k = Math.min(1, dt * 3)
    rig.current.rotation.y += (pointer.x * .5 - rig.current.rotation.y) * k
    rig.current.rotation.x += (-pointer.y * .1 - rig.current.rotation.x) * k
  })

  return <Float speed={1.2} floatIntensity={.2} rotationIntensity={.03}>
    <group ref={rig} position={[0, -.1, 0]} scale={1.08}>
      <pointLight position={[0, 1.2, 1.2]} color="#ff7a00" intensity={5} distance={5} />
      <group position={[0, 1.2, 0]}>
        <mesh><boxGeometry args={[.62, .76, .6]} /><Steel c="#6c7782" /></mesh>
        <mesh position={[0, .08, .31]}><boxGeometry args={[.5, .2, .05]} /><Glow i={3.4} /></mesh>
        <mesh position={[0, -.26, .26]}><boxGeometry args={[.3, .3, .2]} /><Dark /></mesh>
        <mesh position={[0, .43, 0]}><boxGeometry args={[.5, .12, .5]} /><Dark c="#2a3038" /></mesh>
        {sides.map(s => <group key={s}>
          <mesh position={[s * .37, .04, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[.19, .19, .14, 20]} /><Dark c="#2b323b" /></mesh>
          <mesh position={[s * .44, .04, 0]} rotation={[0, 0, Math.PI / 2]}><torusGeometry args={[.13, .02, 8, 24]} /><Glow /></mesh>
          <mesh position={[s * .27, .72, -.02]} rotation={[0, 0, s * -.18]}><cylinderGeometry args={[.025, .03, .62, 8]} /><Steel /></mesh>
          <mesh position={[s * .33, 1.02, -.02]}><sphereGeometry args={[.04, 10, 10]} /><Glow /></mesh>
        </group>)}
      </group>
      <mesh position={[0, .7, 0]}><cylinderGeometry args={[.14, .17, .2, 12]} /><Dark c="#12161b" /></mesh>
      <mesh position={[0, .1, -.02]}><boxGeometry args={[1, 1.05, .55]} /><Dark c="#14181d" /></mesh>
      <mesh position={[0, .52, 0]}><cylinderGeometry args={[.36, .42, .22, 16]} /><Dark c="#1a1f26" /></mesh>
      <mesh position={[0, .22, .08]}><boxGeometry args={[1.02, .66, .56]} /><Steel c="#4d5763" /></mesh>
      <mesh position={[0, .22, .37]}><boxGeometry args={[.3, .5, .06]} /><Dark /></mesh>
      <mesh position={[0, .05, .37]}><sphereGeometry args={[.1, 16, 16]} /><Glow i={3} /></mesh>
      <mesh position={[0, .05, .36]}><torusGeometry args={[.16, .02, 8, 28]} /><Steel /></mesh>
      {sides.map(s => <group key={`torso-${s}`}>
        <mesh position={[s * .34, .2, .37]}><sphereGeometry args={[.085, 16, 16]} /><Glow i={3.2} /></mesh>
        <mesh position={[s * .34, .2, .36]}><torusGeometry args={[.13, .02, 8, 24]} /><Dark c="#0d1014" /></mesh>
        <mesh position={[s * .22, -.42, .26]}><boxGeometry args={[.2, .22, .16]} /><Dark c="#0c0f13" /></mesh>
      </group>)}
      {[-.12, 0, .12].map(x => <mesh key={x} position={[x, -.33, .32]}><boxGeometry args={[.06, .26, .05]} /><Glow i={2} /></mesh>)}
      <mesh position={[0, -.58, .02]}><boxGeometry args={[1.02, .12, .6]} /><Dark c="#2b2f36" /></mesh>
      <mesh position={[0, -.58, .34]}><boxGeometry args={[.2, .12, .04]} /><Steel /></mesh>
      {sides.map(s => <group key={`arm-${s}`} position={[s * .78, .38, 0]}>
        <mesh rotation={[0, 0, s * .22]}><boxGeometry args={[.52, .7, .62]} /><Dark c="#161a20" /></mesh>
        <mesh position={[s * .12, -.62, 0]} rotation={[0, 0, s * .1]}><boxGeometry args={[.46, .62, .5]} /><Dark c="#12161b" /></mesh>
        <mesh position={[s * -.08, -.34, .2]}><torusGeometry args={[.12, .02, 8, 20]} /><Glow /></mesh>
        <mesh position={[s * .12, -1.06, .02]}><cylinderGeometry args={[.1, .12, .5, 12]} /><Steel c="#59636f" /></mesh>
        <mesh position={[s * .12, -1.2, .02]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.12, .025, 8, 20]} /><Glow /></mesh>
        <mesh position={[s * .12, -1.42, .04]}><boxGeometry args={[.2, .26, .16]} /><Dark c="#2c333c" /></mesh>
      </group>)}
      {sides.map(s => <mesh key={`leg-${s}`} position={[s * .27, -1.3, 0]}><boxGeometry args={[.44, 1.3, .46]} /><Dark c="#0f1216" /></mesh>)}
      {sides.map(s => <mesh key={`boot-${s}`} position={[s * .27, -2, .06]}><boxGeometry args={[.46, .22, .64]} /><Dark c="#232830" /></mesh>)}
      <mesh position={[-.56, -1.15, .1]}><capsuleGeometry args={[.17, .8, 8, 16]} /><Yellow /></mesh>
      <mesh position={[-.56, -.95, .27]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.07, .07, .06, 16]} /><Steel c="#c9d0d8" /></mesh>
      {[-.48, -.7].map(y => <mesh key={`stripe-${y}`} position={[-.4, y - .3, .12]}><boxGeometry args={[.08, .5, .06]} /><Glow i={1.2} /></mesh>)}
    </group>
  </Float>
}

const MODEL_URL = `${import.meta.env.BASE_URL}models/robot.glb`
const MODEL_HEIGHT = 4.1

class Boundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

function Model({ url }) {
  const rig = useRef(), root = useRef()
  const { scene, animations } = useGLTF(url)
  const { actions, names } = useAnimations(animations, root)
  const fit = useMemo(() => {
    const obj = scene.clone(true)
    obj.traverse(o => { if (o.isMesh) { o.castShadow = true; if (o.material) o.material.envMapIntensity = 1.2 } })
    const box = new Box3().setFromObject(obj), size = box.getSize(new Vector3()), c = box.getCenter(new Vector3())
    const k = MODEL_HEIGHT / size.y
    return { obj, k, pos: [-c.x * k, -c.y * k - .1, -c.z * k] }
  }, [scene])

  useEffect(() => { const a = actions[names.find(n => /idle/i.test(n)) || names[0]]; a?.reset().fadeIn(.4).play(); return () => a?.fadeOut(.2) }, [actions, names])
  useFrame(({ pointer }, dt) => {
    if (!rig.current) return
    const k = Math.min(1, dt * 3)
    rig.current.rotation.y += (pointer.x * .5 - rig.current.rotation.y) * k
    rig.current.rotation.x += (-pointer.y * .08 - rig.current.rotation.x) * k
  })

  return <Float speed={1.1} floatIntensity={.12} rotationIntensity={.02}>
    <group ref={rig}><group ref={root}><primitive object={fit.obj} scale={fit.k} position={fit.pos} /></group></group>
  </Float>
}

export default function HeroScene({ mobile }) {
  const [hasModel, setHasModel] = useState(false)
  useEffect(() => {
    if (mobile) return
    fetch(MODEL_URL, { method: 'HEAD' }).then(r => setHasModel(r.ok && !(r.headers.get('content-type') || '').includes('text/html'))).catch(() => {})
  }, [mobile])
  if (mobile) return <RobotFallback />
  return <Canvas dpr={[1, mobile ? 1.25 : 2]} camera={{ position: [0, 0, 6.2], fov: 42 }} gl={{ antialias: !mobile, alpha: true, powerPreference: 'high-performance' }}>
    <ambientLight intensity={.45} />
    <pointLight position={[3, 3, 4]} color="#ff9d1a" intensity={46} />
    <pointLight position={[-3, 0, 3]} color="#72c6e8" intensity={26} />
    <spotLight position={[0, 5, 3]} color="#e5f4ff" intensity={40} angle={.6} penumbra={.8} />
    <Boundary fallback={<Robot />}><Suspense fallback={null}>{hasModel ? <Model url={MODEL_URL} /> : <Robot />}</Suspense></Boundary>
    <mesh rotation={[Math.PI / 2.4, 0, 0]} position={[0, -2, -.4]}>
      <torusGeometry args={[1.7, .014, 8, 100]} />
      <meshBasicMaterial color="#ffae24" transparent opacity={.6} />
    </mesh>
    <Sparkles count={mobile ? 24 : 60} scale={[8, 5, 4]} size={2} speed={.3} color="#ffb52e" />
    {!mobile && <ContactShadows position={[0, -2.15, 0]} opacity={.4} blur={2.5} />}
    <Environment preset="city" />
  </Canvas>
}
