import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import HeroCanvas from './animations/HeroCanvas'
import MagneticButton from './animations/MagneticButton'

const headingWords = [
  { text: 'Healthcare', accent: false },
  { text: 'reimagined', accent: true },
  { text: 'with', accent: false },
  { text: 'MedSot', accent: true },
]

const wordVariants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { delay: 0.1 + i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
}

const Header = () => {
  const navigate = useNavigate()
  const sectionRef = useRef(null)

  return (
    <section
      ref={sectionRef}
      data-scroll-section
      className="relative w-full min-h-[calc(100svh-72px)] flex items-center overflow-hidden bg-void"
    >
      <div className="absolute inset-0 bg-mesh-hero pointer-events-none opacity-80" />
      <HeroCanvas />
      <div className="absolute inset-0 bg-gradient-to-r from-void via-void/95 to-void/40 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-void pointer-events-none" />

      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-16 md:py-20">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-button text-small text-neutral-300 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse-glow" />
            Premium doctor booking platform
          </motion.span>

          <h1 className="font-display text-hero text-neutral-50">
            {headingWords.map((word, i) => (
              <motion.span
                key={`${word.text}-${i}`}
                custom={i}
                variants={wordVariants}
                initial="hidden"
                animate="visible"
                className={`inline-block mr-[0.25em] will-change-transform ${
                  word.accent ? 'text-gradient-accent' : ''
                }`}
              >
                {word.text}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="text-body md:text-lg text-neutral-400 mt-6 leading-relaxed"
          >
            Browse verified specialists, book in seconds, and manage your care — all powered by MedSot&apos;s intelligent scheduling.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex flex-wrap items-center gap-4 mt-10"
          >
            <MagneticButton>
              <motion.a
                href="#speciality"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary text-body-sm !px-8 !py-3.5"
              >
                Book appointment
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </motion.a>
            </MagneticButton>
            <MagneticButton>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/doctors')}
                className="btn-secondary text-body-sm !px-8 !py-3.5"
              >
                Browse doctors
              </motion.button>
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="flex flex-wrap items-center gap-6 mt-12 text-small text-neutral-500"
          >
            <div className="flex items-center gap-2">
              <span className="text-accent font-semibold text-h5">500+</span>
              <span>Doctors</span>
            </div>
            <div className="w-px h-4 bg-white/10" />
            <div className="flex items-center gap-2">
              <span className="text-accent font-semibold text-h5">10k+</span>
              <span>Bookings</span>
            </div>
            <div className="w-px h-4 bg-white/10" />
            <div className="flex items-center gap-2">
              <span className="text-accent font-semibold text-h5">4.8★</span>
              <span>Rating</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Header
