import React, { useContext, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import Logo from '../components/ui/Logo'

const Login = () => {
  const { backendUrl, token, setToken } = useContext(AppContext)
  const [state, setState] = useState('Sign Up')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [focused, setFocused] = useState(null)
  const navigate = useNavigate()

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    try {
      if (state === 'Sign Up') {
        const { data } = await axios.post(backendUrl + '/api/user/register', { name, email, password })
        if (data.success) {
          localStorage.setItem('token', data.token)
          setToken(data.token)
        } else {
          toast.error(data.message)
        }
      } else {
        const { data } = await axios.post(backendUrl + '/api/user/login', { email, password })
        if (data.success) {
          localStorage.setItem('token', data.token)
          setToken(data.token)
        } else {
          toast.error(data.message)
        }
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if (token) navigate('/')
  }, [token])

  const fieldAnim = (field) => ({
    scale: focused === field ? 1.01 : 1,
    transition: { duration: 0.2 },
  })

  return (
    <div className="min-h-[85vh] flex items-center justify-center relative py-12">
      <div className="absolute inset-0 bg-mesh-mobile pointer-events-none opacity-60" />

      <motion.form
        onSubmit={onSubmitHandler}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md glass-card p-8 md:p-10 card border-accent/15 shadow-glass-hover"
      >
        <div className="text-center mb-8">
          <Logo size="sm" className="justify-center mb-4" />
          <h1 className="text-h3 text-neutral-50 font-display">
            {state === 'Sign Up' ? 'Create account' : 'Welcome back'}
          </h1>
          <p className="text-body-sm text-neutral-400 mt-2">
            {state === 'Sign Up' ? 'Join MedSot to book appointments' : 'Sign in to your MedSot account'}
          </p>
        </div>

        <div className="space-y-5">
          {state === 'Sign Up' && (
            <motion.div animate={fieldAnim('name')}>
              <label className="label-field">Full Name</label>
              <input
                onFocus={() => setFocused('name')}
                onBlur={() => setFocused(null)}
                onChange={(e) => setName(e.target.value)}
                value={name}
                className="input-field"
                type="text"
                required
              />
            </motion.div>
          )}

          <motion.div animate={fieldAnim('email')}>
            <label className="label-field">Email</label>
            <input
              onFocus={() => setFocused('email')}
              onBlur={() => setFocused(null)}
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              className="input-field"
              type="email"
              required
            />
          </motion.div>

          <motion.div animate={fieldAnim('password')}>
            <label className="label-field">Password</label>
            <input
              onFocus={() => setFocused('password')}
              onBlur={() => setFocused(null)}
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              className="input-field"
              type="password"
              required
            />
          </motion.div>
        </div>

        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn-primary w-full mt-8"
        >
          {state === 'Sign Up' ? 'Create account' : 'Sign in'}
        </motion.button>

        <p className="text-body-sm text-neutral-400 text-center mt-6">
          {state === 'Sign Up' ? (
            <>Already have an account?{' '}
              <button type="button" onClick={() => setState('Login')} className="text-accent hover:underline">Sign in</button>
            </>
          ) : (
            <>New to MedSot?{' '}
              <button type="button" onClick={() => setState('Sign Up')} className="text-accent hover:underline">Create account</button>
            </>
          )}
        </p>
      </motion.form>
    </div>
  )
}

export default Login
