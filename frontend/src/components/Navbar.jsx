import React, { useContext, useState, useRef } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import StaggeredMenu from './menu/StaggeredMenu'
import Logo from './ui/Logo'
import { assets } from '../assets/assets'

const Navbar = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { token, setToken, userData } = useContext(AppContext)
  const [scrolled, setScrolled] = useState(false)
  const lastY = useRef(0)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => {
    setScrolled(y > 8)
    lastY.current = y
  })

  const logout = () => {
    localStorage.removeItem('token')
    setToken(false)
    navigate('/login')
  }

  const navLinkClass = ({ isActive }) =>
    `relative text-body-sm font-medium transition-colors duration-200 ${
      isActive ? 'text-accent' : 'text-neutral-400 hover:text-neutral-100'
    }`

  const menuItems = [
    { label: 'Home', ariaLabel: 'Go to home page', link: '/' },
    { label: 'All Doctors', ariaLabel: 'Browse all doctors', link: '/doctors' },
    { label: 'About', ariaLabel: 'Learn about MedSot', link: '/about' },
    { label: 'Contact', ariaLabel: 'Get in touch', link: '/contact' },
    ...(token
      ? [
          { label: 'My Profile', ariaLabel: 'View your profile', link: '/my-profile' },
          { label: 'Appointments', ariaLabel: 'View your appointments', link: '/my-appointments' },
        ]
      : [{ label: 'Login', ariaLabel: 'Login or create account', link: '/login' }]),
  ]

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav shadow-soft' : 'bg-void/80 backdrop-blur-md border-b border-white/[0.04]'
      }`}
    >
      <nav className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 h-[72px] grid grid-cols-[auto_1fr_auto] lg:grid-cols-[1fr_auto_1fr] items-center gap-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/')}
          className="cursor-pointer justify-self-start"
          aria-label="MedSot home"
        >
          <Logo size="lg" />
        </motion.button>

        <ul className="hidden lg:flex items-center justify-center gap-8">
          <li><NavLink to="/" className={navLinkClass}>Home</NavLink></li>
          <li><NavLink to="/doctors" className={navLinkClass}>Doctors</NavLink></li>
          <li><NavLink to="/about" className={navLinkClass}>About</NavLink></li>
          <li><NavLink to="/contact" className={navLinkClass}>Contact</NavLink></li>
        </ul>

        <div className="flex items-center justify-end gap-2 sm:gap-3">
          {location.pathname === '/' && (
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => window.open(import.meta.env.VITE_ADMIN_URL || 'http://localhost:5174', '_blank')}
              className="hidden md:block btn-ghost text-small !py-2 !px-4"
            >
              Admin
            </motion.button>
          )}

          {token && userData ? (
            <div className="hidden md:flex items-center gap-2 cursor-pointer group relative">
              <img
                className="w-9 h-9 rounded-full object-cover ring-2 ring-accent/30"
                src={userData.image || '/fallback-user.png'}
                alt="profile"
              />
              <img className="w-2 opacity-60" src={assets.dropdown_icon} alt="" />
              <div className="absolute top-full right-0 pt-3 text-body-sm font-medium z-20 hidden group-hover:block">
                <div className="min-w-48 glass-card p-3 flex flex-col gap-1 shadow-glass-hover">
                  <button onClick={() => navigate('/my-profile')} className="text-left px-3 py-2 rounded-input hover:bg-white/[0.06] text-neutral-300 hover:text-accent transition-colors">My Profile</button>
                  <button onClick={() => navigate('/my-appointments')} className="text-left px-3 py-2 rounded-input hover:bg-white/[0.06] text-neutral-300 hover:text-accent transition-colors">Appointments</button>
                  <button onClick={logout} className="text-left px-3 py-2 rounded-input hover:bg-error/10 text-neutral-400 hover:text-error transition-colors">Logout</button>
                </div>
              </div>
            </div>
          ) : (
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/login')}
              className="btn-primary hidden md:flex text-body-sm !py-2.5 !px-6"
            >
              Get Started
            </motion.button>
          )}

          <StaggeredMenu
            className="medslot-menu"
            position="right"
            items={menuItems}
            displaySocials={false}
            displayItemNumbering={true}
            menuButtonColor="#94A3B8"
            openMenuButtonColor="#050810"
            changeMenuColorOnOpen={true}
            colors={['#0a0f1a', '#0F766E']}
            accentColor="#2DD4BF"
            onItemClick={(link) => { navigate(link); scrollTo(0, 0) }}
          />
        </div>
      </nav>
    </header>
  )
}

export default Navbar
