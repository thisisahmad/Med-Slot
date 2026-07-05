import React from 'react'
import { motion } from 'framer-motion'

const StatCard = ({ icon, value, label, index = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.08 }}
    whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45), 0 0 24px rgba(45, 212, 191, 0.12)' }}
    className="card flex items-center gap-4 p-5 min-w-[200px] flex-1 cursor-default"
  >
    <div className="w-14 h-14 rounded-card bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
      <img className="w-8 h-8 object-contain" src={icon} alt="" />
    </div>
    <div>
      <p className="text-h3 text-neutral-800 font-semibold">{value}</p>
      <p className="text-body-sm text-neutral-500 mt-0.5">{label}</p>
    </div>
  </motion.div>
)

export default StatCard
