import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SmoothScrollProvider = ({ children }) => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      smoothTouch: false,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const tickerCallback = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tickerCallback)
    gsap.ticker.lagSmoothing(0)

    document.documentElement.classList.remove('scroll-smooth')

    // Recalculate trigger positions once layout and fonts settle.
    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 600)

    return () => {
      clearTimeout(refreshTimer)
      gsap.ticker.remove(tickerCallback)
      lenis.destroy()
      document.documentElement.classList.add('scroll-smooth')
    }
  }, [])

  return children
}

export default SmoothScrollProvider
