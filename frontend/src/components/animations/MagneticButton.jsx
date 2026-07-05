import React, { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/*
 * Wraps a button/link so it's gently "pulled" toward the cursor when hovered,
 * then springs back on leave. Strength stays subtle to feel physical, not gimmicky.
 */
const MagneticButton = ({ children, strength = 0.35, className = '', ...props }) => {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 220, damping: 16, mass: 0.6 })
  const springY = useSpring(y, { stiffness: 220, damping: 16, mass: 0.6 })

  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)
    x.set(relX * strength)
    y.set(relY * strength)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default MagneticButton
