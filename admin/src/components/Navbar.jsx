import React, { useContext } from 'react'
import { DoctorContext } from '../context/DoctorContext'
import { AdminContext } from '../context/AdminContext'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

const Navbar = () => {
  const { dToken, setDToken } = useContext(DoctorContext)
  const { aToken, setAToken } = useContext(AdminContext)
  const navigate = useNavigate()
  const location = useLocation()

  const logout = () => {
    navigate('/')
    dToken && setDToken('')
    dToken && localStorage.removeItem('dToken')
    aToken && setAToken('')
    aToken && localStorage.removeItem('aToken')
  }

  const goToUserPanel = () => {
    window.location.href = import.meta.env.VITE_FRONTEND_URL || 'http://localhost:5173'
  }

  const isOnDashboard =
    location.pathname === '/admin-dashboard' ||
    location.pathname === '/doctor-dashboard'

  return (
    <nav className="flex justify-between items-center px-4 sm:px-8 py-4 bg-void/80 backdrop-blur-xl border-b border-white/[0.06] shadow-soft sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          onClick={() => navigate('/')}
          className="cursor-pointer font-display font-extrabold tracking-tight text-2xl sm:text-3xl"
        >
          <span className="text-neutral-800">Med</span><span className="text-gradient-accent">Sot</span>
        </motion.button>
        <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-button text-small font-medium bg-accent/10 text-accent border border-accent/25">
          {aToken ? 'Admin' : 'Doctor'}
        </span>
        {isOnDashboard && (
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={goToUserPanel}
            className="hidden md:block text-small text-neutral-500 bg-white/[0.05] border border-white/[0.08] hover:bg-white/[0.1] hover:text-neutral-700 px-4 py-1.5 rounded-button transition-colors"
          >
            User Panel
          </motion.button>
        )}
      </div>

      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        onClick={logout}
        className="btn-primary text-body-sm !px-6 !py-2"
      >
        Logout
      </motion.button>
    </nav>
  )
}

export default Navbar
