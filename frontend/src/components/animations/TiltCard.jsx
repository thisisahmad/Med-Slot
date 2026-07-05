import React, { useRef, useEffect } from 'react'

/*
 * 3D tilt with inertia: the transform eases toward the cursor instead of
 * snapping, and a soft light sheen tracks the pointer across the surface.
 */
const TiltCard = ({ children, className = '', glow = true, maxTilt = 10, onClick, ...props }) => {
  const ref = useRef(null)
  const sheenRef = useRef(null)
  const state = useRef({
    targetX: 0, targetY: 0,
    currentX: 0, currentY: 0,
    hovering: false,
    raf: null,
  })

  useEffect(() => {
    const s = state.current
    return () => {
      if (s.raf) cancelAnimationFrame(s.raf)
    }
  }, [])

  const animate = () => {
    const s = state.current
    const el = ref.current
    if (!el) return

    s.currentX += (s.targetX - s.currentX) * 0.12
    s.currentY += (s.targetY - s.currentY) * 0.12

    const settled = !s.hovering
      && Math.abs(s.currentX) < 0.001
      && Math.abs(s.currentY) < 0.001

    el.style.transform = `perspective(900px) rotateY(${s.currentX * maxTilt}deg) rotateX(${-s.currentY * maxTilt}deg) translateZ(${s.hovering ? 10 : 0}px)`

    if (glow && s.hovering) {
      el.style.boxShadow = `${-s.currentX * 18}px ${s.currentY * 18}px 38px -10px rgba(45, 212, 191, 0.25)`
    } else {
      el.style.boxShadow = ''
    }

    if (settled) {
      el.style.transform = ''
      s.raf = null
      return
    }
    s.raf = requestAnimationFrame(animate)
  }

  const startLoop = () => {
    if (!state.current.raf) {
      state.current.raf = requestAnimationFrame(animate)
    }
  }

  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height

    state.current.targetX = px - 0.5
    state.current.targetY = py - 0.5
    state.current.hovering = true
    startLoop()

    if (sheenRef.current) {
      sheenRef.current.style.opacity = '1'
      sheenRef.current.style.background =
        `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(45,212,191,0.15), transparent 55%)`
    }
  }

  const handleLeave = () => {
    state.current.targetX = 0
    state.current.targetY = 0
    state.current.hovering = false
    startLoop()
    if (sheenRef.current) {
      sheenRef.current.style.opacity = '0'
    }
  }

  return (
    <div
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`relative will-change-transform ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
      {...props}
    >
      {children}
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300"
      />
    </div>
  )
}

export default TiltCard
