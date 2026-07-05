import React, { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

/*
 * Counts from 0 to the numeric part of `value` when scrolled into view.
 * Handles formats like "500+", "10k+", "4.8".
 */
const parseValue = (value) => {
  const match = String(value).match(/^([\d.]+)(.*)$/)
  if (!match) return { target: 0, suffix: String(value), decimals: 0 }
  const target = parseFloat(match[1])
  const decimals = match[1].includes('.') ? match[1].split('.')[1].length : 0
  return { target, suffix: match[2] || '', decimals }
}

const CountUp = ({ value, duration = 1.4, className = '' }) => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [display, setDisplay] = useState('0')
  const { target, suffix, decimals } = parseValue(value)

  useEffect(() => {
    if (!inView) return

    let raf
    const start = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - start) / (duration * 1000), 1)
      // easeOutExpo — snappy start, soft landing
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      setDisplay((target * eased).toFixed(decimals))
      if (progress < 1) {
        raf = requestAnimationFrame(tick)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, target, duration, decimals])

  return (
    <span ref={ref} className={className}>
      {display}{suffix}
    </span>
  )
}

export default CountUp
