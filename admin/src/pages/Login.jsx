import axios from 'axios'
import React, { useContext, useState } from 'react'
import { motion } from 'framer-motion'
import { DoctorContext } from '../context/DoctorContext'
import { AdminContext } from '../context/AdminContext'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'

const Login = () => {

  const [state, setState] = useState('Admin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const backendUrl = import.meta.env.VITE_BACKEND_URL
  const { setDToken } = useContext(DoctorContext)
  const { setAToken } = useContext(AdminContext)

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    if (state === 'Admin') {
      const { data } = await axios.post(backendUrl + '/api/admin/login', { email, password })
      if (data.success) {
        setAToken(data.token)
        localStorage.setItem('aToken', data.token)
      } else {
        toast.error(data.message)
      }
    } else {
      const { data } = await axios.post(backendUrl + '/api/doctor/login', { email, password })
      if (data.success) {
        setDToken(data.token)
        localStorage.setItem('dToken', data.token)
      } else {
        toast.error(data.message)
      }
    }
  }

  return (
    <div className="min-h-screen bg-void flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-secondary/10 blur-3xl" />
      </div>

      <motion.form
        onSubmit={onSubmitHandler}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative w-full max-w-md"
      >
        <div className="card p-8 shadow-card-hover">
          <div className="flex flex-col items-center mb-8">
            <p className="font-display font-extrabold tracking-tight text-4xl mb-4">
              <span className="text-neutral-800">Med</span><span className="text-gradient-accent">Sot</span>
            </p>
            <h1 className="text-h4 text-neutral-800">
              <span className="text-accent">{state}</span> Login
            </h1>
            <p className="text-body-sm text-neutral-500 mt-1">Sign in to your dashboard</p>
          </div>

          {/* Role toggle */}
          <div className="flex rounded-input bg-white/[0.04] border border-white/[0.08] p-1 mb-6">
            {['Admin', 'Doctor'].map(role => (
              <button
                key={role}
                type="button"
                onClick={() => setState(role)}
                className={`flex-1 py-2 text-body-sm font-medium rounded-input transition-all ${
                  state === role
                    ? 'bg-accent text-void shadow-glow-accent'
                    : 'text-neutral-500 hover:text-neutral-700'
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-body-sm text-neutral-600 mb-1 block">Email</label>
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                className="input-field"
                type="email"
                required
              />
            </div>
            <div>
              <label className="text-body-sm text-neutral-600 mb-1 block">Password</label>
              <input
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                className="input-field"
                type="password"
                required
              />
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="btn-primary w-full mt-6 py-3"
          >
            Sign in
          </motion.button>
        </div>
      </motion.form>
    </div>
  )
}

export default Login
