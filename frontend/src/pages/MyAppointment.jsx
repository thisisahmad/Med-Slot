import React, { useContext, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'
import StarRating from '../components/StarRating'
import StatusBadge, { getAppointmentStatus } from '../components/StatusBadge'
import { DoctorGridSkeleton } from '../components/Skeleton'

const MyAppointments = () => {
  const { backendUrl, token, getDoctorsData } = useContext(AppContext)
  const navigate = useNavigate()
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [payment, setPayment] = useState('')
  const [reviewForms, setReviewForms] = useState({})

  const months = [' ', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

  const slotDateFormat = (slotDate) => {
    const [day, month, year] = slotDate.split('_')
    return `${day} ${months[Number(month)]} ${year}`
  }

  const getUserAppointments = async () => {
    try {
      setLoading(true)
      const { data } = await axios.get(backendUrl + '/api/user/appointments', { headers: { token } })
      setAppointments(data.appointments.reverse())
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(backendUrl + '/api/user/cancel-appointment', { appointmentId }, { headers: { token } })
      if (data.success) {
        toast.success(data.message)
        getUserAppointments()
        getDoctorsData()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  const initPay = (order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: 'MedSot Appointment',
      description: 'Appointment Payment',
      order_id: order.id,
      receipt: order.receipt,
      handler: async (response) => {
        try {
          const { data } = await axios.post(backendUrl + '/api/user/verifyRazorpay', response, { headers: { token } })
          if (data.success) {
            navigate('/my-appointments')
            getUserAppointments()
          }
        } catch (error) {
          console.log(error)
          toast.error(error.message)
        }
      },
    }
    const rzp = new window.Razorpay(options)
    rzp.open()
  }

  const appointmentRazorpay = async (appointmentId) => {
    try {
      const { data } = await axios.post(backendUrl + '/api/user/payment-razorpay', { appointmentId }, { headers: { token } })
      if (data.success) {
        initPay(data.order)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  const openReviewForm = (appointmentId) => {
    setReviewForms((prev) => ({
      ...prev,
      [appointmentId]: { rating: 5, comment: '', open: true },
    }))
  }

  const submitReview = async (appointmentId) => {
    const form = reviewForms[appointmentId]
    if (!form?.rating) return

    try {
      const { data } = await axios.post(
        backendUrl + '/api/user/add-review',
        { appointmentId, rating: form.rating, comment: form.comment },
        { headers: { token } }
      )

      if (data.success) {
        toast.success(data.message)
        setReviewForms((prev) => {
          const next = { ...prev }
          delete next[appointmentId]
          return next
        })
        getUserAppointments()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    }
  }

  useEffect(() => {
    if (token) getUserAppointments()
  }, [token])

  return (
    <div className="page-wrap">
      <p className="section-label">Appointments</p>
      <h1 className="section-title mb-8">My appointments</h1>

      {loading ? (
        <DoctorGridSkeleton count={3} />
      ) : appointments.length === 0 ? (
        <div className="glass-card p-12 text-center card">
          <p className="text-neutral-400 mb-6">No appointments yet.</p>
          <motion.button whileTap={{ scale: 0.98 }} onClick={() => navigate('/doctors')} className="btn-primary">
            Browse doctors
          </motion.button>
        </div>
      ) : (
        <div className="space-y-5">
          {appointments.map((item, index) => (
            <motion.div
              key={item._id || index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="glass-card p-5 md:p-6 card"
            >
              <div className="flex flex-col sm:flex-row gap-5">
                <img className="w-full sm:w-32 h-32 sm:h-auto rounded-xl object-cover bg-surface-muted" src={item.docData.image} alt="" />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <p className="text-h5 text-neutral-100">{item.docData.name}</p>
                    <StatusBadge status={getAppointmentStatus(item)} />
                    {item.payment && !item.isCompleted && <StatusBadge status="paid" />}
                  </div>
                  <p className="text-body-sm text-neutral-400">{item.docData.speciality}</p>
                  <p className="text-body-sm text-neutral-500 mt-2">
                    {slotDateFormat(item.slotDate)} · {item.slotTime}
                  </p>
                  <p className="text-small text-neutral-600 mt-1">{item.docData.address?.line1}</p>

                  {item.isCompleted && !item.reviewed && (
                    <div className="mt-4 p-4 glass rounded-card max-w-md">
                      {reviewForms[item._id]?.open ? (
                        <div className="space-y-3">
                          <p className="font-medium text-neutral-200 text-body-sm">Rate your visit</p>
                          <StarRating
                            value={reviewForms[item._id].rating}
                            onChange={(rating) => setReviewForms((prev) => ({
                              ...prev,
                              [item._id]: { ...prev[item._id], rating },
                            }))}
                          />
                          <textarea
                            value={reviewForms[item._id].comment}
                            onChange={(e) => setReviewForms((prev) => ({
                              ...prev,
                              [item._id]: { ...prev[item._id], comment: e.target.value },
                            }))}
                            placeholder="Share your experience (optional)"
                            rows={2}
                            className="input-field resize-none text-body-sm"
                          />
                          <div className="flex gap-2">
                            <button onClick={() => submitReview(item._id)} className="btn-primary !py-2 !px-5 text-body-sm">Submit</button>
                            <button onClick={() => setReviewForms((prev) => { const n = { ...prev }; delete n[item._id]; return n })} className="btn-ghost !py-2 text-body-sm">Cancel</button>
                          </div>
                        </div>
                      ) : (
                        <button onClick={() => openReviewForm(item._id)} className="text-accent text-body-sm font-medium hover:underline">
                          Leave a review
                        </button>
                      )}
                    </div>
                  )}

                  {item.reviewed && <p className="mt-2 text-small text-success">✓ Review submitted</p>}
                </div>

                <div className="flex sm:flex-col gap-2 justify-end shrink-0">
                  {!item.cancelled && !item.payment && !item.isCompleted && payment !== item._id && (
                    <motion.button whileTap={{ scale: 0.98 }} onClick={() => setPayment(item._id)} className="btn-secondary !py-2 text-body-sm whitespace-nowrap">
                      Pay online
                    </motion.button>
                  )}
                  {!item.cancelled && !item.payment && !item.isCompleted && payment === item._id && (
                    <motion.button whileTap={{ scale: 0.98 }} onClick={() => appointmentRazorpay(item._id)} className="btn-secondary !py-2 flex items-center justify-center">
                      <img className="max-w-20 max-h-5" src={assets.razorpay_logo} alt="Razorpay" />
                    </motion.button>
                  )}
                  {!item.cancelled && !item.isCompleted && (
                    <motion.button whileTap={{ scale: 0.98 }} onClick={() => cancelAppointment(item._id)} className="btn-ghost !py-2 text-error hover:!bg-error/10 text-body-sm whitespace-nowrap">
                      Cancel
                    </motion.button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MyAppointments
