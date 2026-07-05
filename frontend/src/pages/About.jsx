import React from 'react'
import { motion } from 'framer-motion'
import { assets } from '../assets/assets'
import ScrollRevealSection from '../components/animations/ScrollRevealSection'

const pillars = [
  { title: 'Efficiency', desc: 'Streamlined appointment scheduling that fits into your busy lifestyle.' },
  { title: 'Convenience', desc: 'Access to a network of trusted healthcare professionals in your area.' },
  { title: 'Personalization', desc: 'Tailored recommendations and reminders to help you stay on top of your health.' },
]

const About = () => {
  return (
    <div className="page-wrap">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
        <p className="section-label">About</p>
        <h1 className="section-title">About MedSot</h1>
      </motion.div>

      <ScrollRevealSection>
        <div className="flex flex-col md:flex-row gap-12 items-center mb-section">
          <img className="w-full md:max-w-md rounded-glass glass-card p-2" src={assets.about_image} alt="" />
          <div className="flex flex-col gap-5 text-body-sm text-neutral-400 leading-relaxed">
            <p>Welcome to <strong className="text-neutral-100">MedSot</strong>, your trusted partner in managing healthcare needs conveniently and efficiently. We understand the challenges individuals face when scheduling doctor appointments and managing health records.</p>
            <p>MedSot is committed to excellence in healthcare technology — integrating the latest advancements to improve user experience and deliver superior service at every step.</p>
            <p className="text-h5 text-accent font-display">Our Vision</p>
            <p>Our vision at MedSot is to create a seamless healthcare experience for every user, bridging the gap between patients and providers so you can access care when you need it.</p>
          </div>
        </div>
      </ScrollRevealSection>

      <ScrollRevealSection staggerSelector=".pillar-card">
        <div className="mb-section">
          <p className="section-label text-center mb-3">Why choose us</p>
          <h2 className="section-title text-center mb-10">Built for modern care</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {pillars.map((p) => (
              <motion.div
                key={p.title}
                whileHover={{ y: -4 }}
                className="pillar-card glass-card-hover p-8 md:p-10 card group cursor-default"
              >
                <p className="text-h5 text-accent font-display mb-3">{p.title}</p>
                <p className="text-body-sm text-neutral-400 group-hover:text-neutral-300 transition-colors">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollRevealSection>
    </div>
  )
}

export default About
