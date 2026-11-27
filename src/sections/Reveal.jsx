import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Reveal({ children, className = '' }) {
  const root = useRef()

  useEffect(() => {
    const container = root.current
    if (!container || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const cards = Array.from(container.children)
    if (!cards.length) return

    const isGameGrid = className.split(' ').includes('gamegrid')
    const visible = new Set()
    const animations = new Map()
    let lastScrollY = window.scrollY
    let direction = 1

    const updateDirection = () => {
      const currentY = window.scrollY
      if (currentY !== lastScrollY) direction = currentY > lastScrollY ? 1 : -1
      lastScrollY = currentY
    }
    window.addEventListener('scroll', updateDirection, { passive: true })

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const card = entry.target
        const wasVisible = visible.has(card)
        const index = cards.indexOf(card)
        const side = index % 2 === 0 ? -1 : 1
        if (entry.isIntersecting && !wasVisible) {
          visible.add(card)
          card.classList.add('scroll-in-view')
          animations.get(card)?.kill()
          animations.set(card, gsap.fromTo(card,
            {
              autoAlpha: 0,
              x: side * direction * (isGameGrid ? 64 : 30),
              y: direction * (isGameGrid ? 58 : 38),
              scale: isGameGrid ? .82 : .93,
              rotationX: direction * (isGameGrid ? 12 : 5),
              rotationY: side * direction * (isGameGrid ? 15 : 6),
              transformPerspective: 1000,
              transformOrigin: `${side < 0 ? 'left' : 'right'} ${direction > 0 ? 'bottom' : 'top'}`,
            },
            {
              autoAlpha: 1,
              x: 0,
              y: 0,
              scale: 1,
              rotationX: 0,
              rotationY: 0,
              duration: isGameGrid ? .92 : .72,
              delay: Math.min(index % 4, 3) * .08,
              ease: 'back.out(1.35)',
              overwrite: true,
              onComplete: () => gsap.set(card, { clearProps: 'transform,opacity,visibility' }),
            },
          ))
        } else if (!entry.isIntersecting && wasVisible) {
          visible.delete(card)
          card.classList.remove('scroll-in-view')
          animations.get(card)?.kill()
          animations.set(card, gsap.to(card, {
            autoAlpha: 0,
            x: side * direction * (isGameGrid ? 30 : 16),
            y: direction > 0 ? -42 : 42,
            scale: isGameGrid ? .9 : .95,
            rotationX: direction > 0 ? -7 : 7,
            rotationY: side * direction * 8,
            transformPerspective: 1000,
            transformOrigin: `${side < 0 ? 'left' : 'right'} ${direction > 0 ? 'top' : 'bottom'}`,
            duration: .48,
            ease: 'power2.inOut',
            overwrite: true,
          }))
        }
      })
    }, { threshold: .04, rootMargin: '100px 0px 100px 0px' })

    cards.forEach(card => observer.observe(card))
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', updateDirection)
      animations.forEach(animation => animation.kill())
      cards.forEach(card => card.classList.remove('scroll-in-view'))
      gsap.set(cards, { clearProps: 'transform,opacity,visibility' })
    }
  }, [className])

  return <div ref={root} className={className}>{children}</div>
}
