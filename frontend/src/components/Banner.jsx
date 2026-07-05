import React from 'react'
import { motion } from 'framer-motion'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import MagneticButton from './animations/MagneticButton'

const Banner = () => {
  const navigate = useNavigate()

  return (
    <section className="page-wrap pb-section">
      <div
        data-reveal-banner
        className="relative overflow-hidden glass-card rounded-glass px-8 md:px-14 py-14 md:py-20 flex flex-col md:flex-row items-center gap-10 border-accent/20"
      >
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-accent/10 via-transparent to-violet/10" />
        <div className="absolute top-0 right-0 w-72 h-72 bg-accent/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="flex-1 z-10 text-center md:text-left">
          <h2 className="font-display text-h2 md:text-h1 text-neutral-50 leading-tight">
            Ready to take control of your health?
          </h2>
          <p className="text-body-sm text-neutral-400 mt-4 max-w-md">
            Create a free MedSot account and book your first appointment in under 60 seconds.
          </p>
          <MagneticButton className="mt-8">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => { navigate('/login'); scrollTo(0, 0) }}
              className="btn-primary"
            >
              Get started — it&apos;s free
            </motion.button>
          </MagneticButton>
        </div>

        <div className="hidden md:block md:w-64 lg:w-72 relative z-10 animate-float">
          <img className="w-full drop-shadow-2xl opacity-90" src={assets.appointment_img} alt="" />
        </div>
      </div>
    </section>
  )
}

export default Banner
