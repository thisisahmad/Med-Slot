import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const buildThreadPath = (sections) => {
  if (!sections.length) return 'M 32 0 L 32 1000'

  const points = sections.map((el) => {
    const rect = el.getBoundingClientRect()
    const y = rect.top + window.scrollY + rect.height * 0.35
    const x = 28 + Math.sin(y * 0.002) * 8
    return { x, y }
  })

  let path = `M ${points[0].x} ${points[0].y}`
  for (let i = 1; i < points.length; i += 1) {
    const prev = points[i - 1]
    const curr = points[i]
    const midY = (prev.y + curr.y) / 2
    path += ` C ${prev.x} ${midY}, ${curr.x} ${midY}, ${curr.x} ${curr.y}`
  }

  const last = points[points.length - 1]
  path += ` L ${last.x} ${last.y + 120}`

  return path
}

const ScrollProgressLine = () => {
  const pathRef = useRef(null)
  const [height, setHeight] = useState(3000)

  useEffect(() => {
    const updatePath = () => {
      ScrollTrigger.getById('scroll-thread')?.kill()

      const sections = document.querySelectorAll('[data-scroll-section]')
      if (!sections.length || !pathRef.current) return

      const path = buildThreadPath(sections)
      pathRef.current.setAttribute('d', path)

      const svgHeight = Math.max(document.documentElement.scrollHeight, window.innerHeight)
      setHeight(svgHeight)

      const length = pathRef.current.getTotalLength()
      gsap.set(pathRef.current, { strokeDasharray: length, strokeDashoffset: length })

      ScrollTrigger.create({
        id: 'scroll-thread',
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.6,
        onUpdate: (self) => {
          gsap.to(pathRef.current, {
            strokeDashoffset: length * (1 - self.progress),
            duration: 0.1,
            overwrite: true,
          })
        },
      })

      ScrollTrigger.refresh()
    }

    const timer = setTimeout(updatePath, 400)
    window.addEventListener('resize', updatePath)

    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', updatePath)
      ScrollTrigger.getById('scroll-thread')?.kill()
    }
  }, [])

  return (
    <div className="fixed left-2 sm:left-6 top-0 w-16 pointer-events-none z-[1] hidden md:block" aria-hidden="true">
      <svg width="64" height={height} viewBox={`0 0 64 ${height}`} fill="none" className="overflow-visible">
        <defs>
          <linearGradient id="thread-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#14B8A6" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        <path
          ref={pathRef}
          stroke="url(#thread-gradient)"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          opacity="0.6"
        />
      </svg>
    </div>
  )
}

export default ScrollProgressLine
