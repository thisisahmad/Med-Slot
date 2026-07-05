import React, { useContext, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { AppContext } from '../context/AppContext'

const urgencyStyles = {
  routine: 'bg-success-light text-success',
  soon: 'bg-warning-light text-warning',
  urgent: 'bg-error-light text-error',
}

const urgencyLabels = {
  routine: 'Routine',
  soon: 'See a doctor soon',
  urgent: 'Urgent',
}

const SymptomChecker = () => {
  const { backendUrl } = useContext(AppContext)
  const navigate = useNavigate()

  const [symptoms, setSymptoms] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!symptoms.trim()) return

    setLoading(true)
    setResult(null)

    try {
      const { data } = await axios.post(`${backendUrl}/api/ai/recommend-specialty`, {
        symptoms: symptoms.trim(),
      })

      if (data.success) {
        setResult(data)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section data-scroll-section className="page-wrap">
      <div className="glass-card p-6 md:p-10 border-accent/15 shadow-glass-hover card">
        <div className="flex flex-col md:flex-row md:items-start gap-8 md:gap-12">
          <div className="flex-1">
            <p className="section-label">AI Symptom Checker</p>
            <h2 className="text-h3 md:text-h2 text-neutral-50 mb-2">
              Not sure which doctor to see?
            </h2>
            <p className="text-body-sm text-neutral-400 mb-6">
              Describe how you&apos;re feeling and MedSot will suggest the right specialty to book.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <textarea
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="Describe how you're feeling..."
                rows={4}
                className="input-field resize-none"
                required
              />
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.03 }}
                whileTap={{ scale: loading ? 1 : 0.97 }}
                className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? 'Finding your doctor…' : 'Find my doctor'}
              </motion.button>
            </form>

            <p className="text-small text-neutral-500 mt-4">
              This is not a medical diagnosis. For emergencies, call your local emergency number immediately.
            </p>
          </div>

          <div className="flex-1 min-h-[200px]">
            {loading && (
              <div className="space-y-4 p-6 glass rounded-card">
                <div className="skeleton h-4 w-24 rounded-full" />
                <div className="skeleton h-6 w-48" />
                <div className="skeleton h-4 w-full" />
                <div className="skeleton h-4 w-3/4" />
                <div className="skeleton h-10 w-40 rounded-button mt-2" />
              </div>
            )}

            {!loading && result && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 glass rounded-card border border-accent/20 space-y-4"
              >
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-small text-neutral-500">Recommended specialty</span>
                  <span className={`pill ${urgencyStyles[result.urgency]}`}>
                    {urgencyLabels[result.urgency]}
                  </span>
                </div>

                <h3 className="text-h4 text-accent">{result.specialty}</h3>
                <p className="text-body-sm text-neutral-300">{result.reason}</p>

                {result.urgency === 'urgent' && (
                  <div className="bg-error-light border border-error/20 text-error text-body-sm px-4 py-3 rounded-input font-medium">
                    ⚠️ These symptoms may need immediate attention. Please seek emergency medical care now if you are in distress.
                  </div>
                )}

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => { navigate(`/doctors/${result.specialty}`); scrollTo(0, 0) }}
                  className="btn-primary text-body-sm"
                >
                  See {result.specialty} doctors
                </motion.button>
              </motion.div>
            )}

            {!loading && !result && (
              <div className="h-full min-h-[200px] flex items-center justify-center p-6 border border-dashed border-white/10 rounded-card text-body-sm text-neutral-500 text-center">
                Your recommendation will appear here
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default SymptomChecker
