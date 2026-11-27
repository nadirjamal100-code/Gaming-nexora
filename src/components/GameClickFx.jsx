import { useEffect, useRef, useState } from 'react'

export default function GameClickFx() {
  const [shot, setShot] = useState(null)
  const sequence = useRef(0)
  const timer = useRef()

  useEffect(() => {
    const fire = event => {
      if (event.button !== 0 || event.pointerType === 'touch') return
      setShot({ x: event.clientX, y: event.clientY, id: ++sequence.current })
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setShot(null), 360)
    }
    window.addEventListener('pointerdown', fire, { passive: true })
    return () => {
      window.removeEventListener('pointerdown', fire)
      clearTimeout(timer.current)
    }
  }, [])

  if (!shot) return null
  return <span key={shot.id} className="game-fire-burst" style={{ left: shot.x, top: shot.y }} aria-hidden="true" />
}
