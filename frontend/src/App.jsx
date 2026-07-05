import React from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Home from './pages/Home'
import Doctors from './pages/Doctors'
import Login from './pages/Login'
import About from './pages/About'
import Contact from './pages/Contact'
import MyProfile from './pages/MyProfile'
import MyAppointment from './pages/MyAppointment'
import Appointment from './Appointment'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PageTransition from './components/PageTransition'
import BookingAssistant from './components/BookingAssistant'
import ScrollProgressLine from './components/animations/ScrollProgressLine'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const Contained = ({ children }) => (
  <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20">
    <PageTransition>{children}</PageTransition>
  </div>
)

const App = () => {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-void">
      <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-accent/[0.07] blur-[140px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-violet/[0.05] blur-[120px] rounded-full" />
      </div>

      {isHome && <ScrollProgressLine />}

      <ToastContainer
        theme="dark"
        toastClassName="!bg-surface-elevated !border !border-white/10 !text-neutral-100"
      />

      <Navbar />

      <main className="relative z-10 pt-[72px]">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/doctors" element={<Contained><Doctors /></Contained>} />
            <Route path="/doctors/:speciality" element={<Contained><Doctors /></Contained>} />
            <Route path="/login" element={<Contained><Login /></Contained>} />
            <Route path="/about" element={<Contained><About /></Contained>} />
            <Route path="/contact" element={<Contained><Contact /></Contained>} />
            <Route path="/my-profile" element={<Contained><MyProfile /></Contained>} />
            <Route path="/my-appointments" element={<Contained><MyAppointment /></Contained>} />
            <Route path="/appointment/:docId" element={<Contained><Appointment /></Contained>} />
          </Routes>
        </AnimatePresence>

        <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20">
          <Footer />
        </div>
      </main>

      <BookingAssistant />
    </div>
  )
}

export default App
