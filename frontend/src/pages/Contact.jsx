import React from 'react'
import { motion } from 'framer-motion'
import { assets } from '../assets/assets'
import MagneticButton from '../components/animations/MagneticButton'

const Contact = () => {
  return (
    <div className="page-wrap">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
        <p className="section-label">Contact</p>
        <h1 className="section-title">Get in touch</h1>
        <p className="section-desc mx-auto">We&apos;d love to hear from you. Reach out to the MedSot team anytime.</p>
      </motion.div>

      <div className="glass-card p-6 md:p-10 card flex flex-col md:flex-row gap-12 items-center">
        <img className="w-full md:max-w-sm rounded-2xl opacity-90" src={assets.contact_image} alt="" />
        <div className="flex flex-col gap-8 flex-1">
          <div>
            <p className="text-h6 text-neutral-100 mb-2">Our office</p>
            <p className="text-body-sm text-neutral-400 leading-relaxed">
              54709 Willms Station<br />Suite 350, Washington, USA
            </p>
          </div>
          <div>
            <p className="text-h6 text-neutral-100 mb-2">Contact</p>
            <p className="text-body-sm text-neutral-400">
              Tel: (415) 555-0132<br />
              Email: <a href="mailto:support@medsot.com" className="text-accent hover:underline">support@medsot.com</a>
            </p>
          </div>
          <div>
            <p className="text-h6 text-neutral-100 mb-2">Careers at MedSot</p>
            <p className="text-body-sm text-neutral-400 mb-4">Learn more about our teams and job openings.</p>
            <MagneticButton>
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="btn-secondary">
                Explore jobs
              </motion.button>
            </MagneticButton>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
