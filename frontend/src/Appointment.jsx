import React, { useContext, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from './context/AppContext'
import { assets } from './assets/assets'
import RelatedDoctors from './components/RelatedDoctors'
import StarRating from './components/StarRating'
import axios from 'axios'
import { toast } from 'react-toastify'

const Appointment = () => {
  const { docId } = useParams()
  const navigate = useNavigate()
  const { doctors, currency, backendUrl, token, getDoctorsData } = useContext(AppContext)
  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

  const [docInfo, setDocInfo] = useState(null)
  const [docSlots, setDocSlots] = useState([])
  const [slotIndex, setSlotIndex] = useState(0)
  const [slotTime, setSlotTime] = useState('')
  const [reviews, setReviews] = useState([])
  const [reviewStats, setReviewStats] = useState({ averageRating: 0, reviewCount: 0 })

  const fetchDocInfo = async () => {
    const doc = doctors.find((doc) => doc._id === docId)
    if (doc) {
      setDocInfo({ ...doc, slots_booked: doc.slots_booked || {} })
    }
  }

  const fetchReviews = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/doctor/${docId}/reviews`)
      if (data.success) {
        setReviews(data.reviews)
        setReviewStats({ averageRating: data.averageRating, reviewCount: data.reviewCount })
      }
    } catch (error) {
      console.log(error)
    }
  }

  const getAvailableSlots = () => {
    if (!docInfo) return
    setDocSlots([])

    const today = new Date()

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(today)
      currentDate.setDate(today.getDate() + i)

      const endTime = new Date(currentDate)
      endTime.setHours(21, 0, 0, 0)

      if (today.getDate() === currentDate.getDate()) {
        currentDate.setHours(currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10)
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0)
      } else {
        currentDate.setHours(10)
        currentDate.setMinutes(0)
      }

      const timeSlots = []

      while (currentDate < endTime) {
        const formattedTime = currentDate.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        })

        const day = currentDate.getDate()
        const month = currentDate.getMonth() + 1
        const year = currentDate.getFullYear()
        const slotDate = `${day}_${month}_${year}`

        const isSlotAvailable =
          !docInfo?.slots_booked?.[slotDate] ||
          !docInfo.slots_booked[slotDate].includes(formattedTime)

        if (isSlotAvailable) {
          timeSlots.push({
            datetime: new Date(currentDate),
            time: formattedTime,
          })
        }

        currentDate.setMinutes(currentDate.getMinutes() + 30)
      }

      setDocSlots((prev) => [...prev, timeSlots])
    }
  }

  const bookAppointment = async () => {
    if (!token) {
      toast.warning('Login to book appointment')
      return navigate('/login')
    }

    const date = docSlots[slotIndex][0].datetime

    const day = date.getDate()
    const month = date.getMonth() + 1
    const year = date.getFullYear()
    const slotDate = `${day}_${month}_${year}`

    try {
      const { data } = await axios.post(
        backendUrl + '/api/user/book-appointment',
        { docId, slotDate, slotTime },
        { headers: { token } }
      )
      if (data.success) {
        toast.success(data.message)
        getDoctorsData()
        navigate('/my-appointments')
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if (doctors.length > 0) fetchDocInfo()
  }, [doctors, docId])

  useEffect(() => {
    if (docId) fetchReviews()
  }, [docId])

  useEffect(() => {
    if (docInfo) getAvailableSlots()
  }, [docInfo])

  if (!docInfo) return null

  return (
    <div className="page-wrap">
      <div className="lg:grid lg:grid-cols-[1fr_340px] gap-10 items-start">
        <div className="space-y-10">
          {/* Doctor header */}
          <div className="glass-card overflow-hidden card">
            <div className="relative h-48 md:h-56 bg-gradient-to-br from-accent/20 to-violet/10">
              <img className="absolute bottom-0 left-6 w-32 h-32 md:w-40 md:h-40 rounded-2xl object-cover border-4 border-void shadow-glass" src={docInfo.image} alt={docInfo.name} />
            </div>
            <div className="p-6 md:p-8 pt-20 md:pt-8 md:pl-52">
              <p className="flex items-center gap-2 text-h3 text-neutral-50 font-display">
                {docInfo.name}
                <img src={assets.verified_icon} alt="verified" className="w-5 opacity-80" />
              </p>
              <div className="flex items-center gap-2 mt-2 text-neutral-400 flex-wrap">
                <p>{docInfo.degree} · {docInfo.speciality}</p>
                <span className="pill bg-white/10 text-neutral-300">{docInfo.experience}</span>
              </div>
              {(reviewStats.reviewCount > 0 || docInfo.reviewCount > 0) && (
                <div className="flex items-center gap-2 mt-3">
                  <StarRating value={Math.round(reviewStats.averageRating || docInfo.averageRating || 0)} readOnly size="sm" />
                  <span className="text-body-sm text-neutral-400">
                    {(reviewStats.averageRating || docInfo.averageRating || 0).toFixed(1)} ({reviewStats.reviewCount || docInfo.reviewCount || 0} reviews)
                  </span>
                </div>
              )}
              <p className="text-body-sm text-neutral-400 mt-4 leading-relaxed max-w-2xl">{docInfo.about}</p>
            </div>
          </div>

          {/* Slot picker */}
          <div className="glass-card p-6 md:p-8 card">
            <p className="section-label !mb-2">Schedule</p>
            <h2 className="text-h4 text-neutral-100 mb-6">Select a time slot</h2>

            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
              {docSlots.length > 0 &&
                docSlots.map((item, index) => (
                  <motion.button
                    key={index}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => { setSlotIndex(index); setSlotTime('') }}
                    className={`flex-shrink-0 text-center py-4 px-5 min-w-[72px] rounded-2xl cursor-pointer transition-all duration-300 border ${
                      slotIndex === index
                        ? 'bg-accent text-void border-accent shadow-glow-accent scale-105'
                        : 'border-white/10 text-neutral-400 hover:border-accent/30'
                    }`}
                  >
                    <p className="text-micro">{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
                    <p className="text-h5 font-semibold mt-1">{item[0] && item[0].datetime.getDate()}</p>
                  </motion.button>
                ))}
            </div>

            <div className="flex flex-wrap gap-2 mt-6">
              {docSlots.length > 0 &&
                docSlots[slotIndex] &&
                docSlots[slotIndex].map((item, index) => (
                  <motion.button
                    key={index}
                    whileTap={{ scale: 0.95 }}
                    layout
                    onClick={() => setSlotTime(item.time)}
                    className={`text-body-sm px-5 py-2.5 rounded-button cursor-pointer transition-all duration-300 border ${
                      item.time === slotTime
                        ? 'bg-accent text-void border-accent shadow-glow-accent'
                        : 'border-white/10 text-neutral-400 hover:border-accent/30 hover:text-neutral-200'
                    }`}
                  >
                    {item.time.toLowerCase()}
                  </motion.button>
                ))}
            </div>

            <AnimatePresence>
              {slotTime && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-8 pt-6 border-t border-white/[0.06]"
                >
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={bookAppointment}
                    className="btn-primary w-full sm:w-auto !px-12"
                  >
                    Confirm booking
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {reviews.length > 0 && (
            <div>
              <h2 className="text-h4 text-neutral-100 mb-6">Patient reviews</h2>
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div key={review._id} className="glass-card p-5 card">
                    <div className="flex items-center gap-3 mb-3">
                      {review.userImage ? (
                        <img src={review.userImage} alt="" className="w-9 h-9 rounded-full object-cover ring-2 ring-accent/20" />
                      ) : (
                        <div className="w-9 h-9 rounded-full bg-accent/20 flex items-center justify-center text-accent text-sm font-medium">
                          {review.userName?.[0]}
                        </div>
                      )}
                      <div>
                        <p className="font-medium text-neutral-100 text-body-sm">{review.userName}</p>
                        <StarRating value={review.rating} readOnly size="sm" />
                      </div>
                    </div>
                    {review.comment && <p className="text-body-sm text-neutral-400">{review.comment}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sticky summary */}
        <aside className="lg:sticky lg:top-28">
          <div className="glass-card p-6 card border-accent/15">
            <p className="text-small text-neutral-500 uppercase tracking-wider mb-4">Booking summary</p>
            <div className="flex items-center gap-4 mb-6">
              <img className="w-16 h-16 rounded-xl object-cover" src={docInfo.image} alt="" />
              <div>
                <p className="text-h6 text-neutral-100 font-semibold">{docInfo.name}</p>
                <p className="text-small text-neutral-400">{docInfo.speciality}</p>
              </div>
            </div>
            <div className="space-y-3 text-body-sm border-t border-white/[0.06] pt-4">
              <div className="flex justify-between text-neutral-400">
                <span>Consultation fee</span>
                <span className="text-neutral-100 font-medium">{currency} {docInfo.fees}</span>
              </div>
              {slotTime && docSlots[slotIndex]?.[0] && (
                <>
                  <div className="flex justify-between text-neutral-400">
                    <span>Date</span>
                    <span className="text-accent">{docSlots[slotIndex][0].datetime.toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between text-neutral-400">
                    <span>Time</span>
                    <span className="text-accent">{slotTime}</span>
                  </div>
                </>
              )}
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={bookAppointment}
              disabled={!slotTime}
              className="btn-primary w-full mt-6 disabled:opacity-40"
            >
              Book appointment
            </motion.button>
          </div>
        </aside>
      </div>

      <RelatedDoctors speciality={docInfo.speciality} docId={docId} />
    </div>
  )
}

export default Appointment
