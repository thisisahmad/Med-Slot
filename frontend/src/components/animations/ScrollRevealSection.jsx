import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const ScrollRevealSection = ({
  children,
  className = '',
  staggerSelector = '[data-reveal-item], .card',
  delay = 0,
}) => {
  const ref = useRef(null)

  useEffect(() => {
    const section = ref.current
    if (!section) return

    const header = section.querySelector('[data-reveal-header]')
    const items = section.querySelectorAll(staggerSelector)
    const targets = items.length > 0 ? Array.from(items) : [section]

    gsap.set(header || [], { opacity: 0, y: 32 })
    gsap.set(targets, { opacity: 0, y: 36 })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 82%',
        once: true,
      },
      delay,
    })

    if (header) {
      tl.to(header, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' })
    }

    tl.to(
      targets,
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
      },
      header ? '-=0.25' : 0
    )

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === section) st.kill()
      })
    }
  }, [staggerSelector, delay])

  return (
    <div ref={ref} data-scroll-section className={className}>
      {children}
    </div>
  )
}

export default ScrollRevealSection
