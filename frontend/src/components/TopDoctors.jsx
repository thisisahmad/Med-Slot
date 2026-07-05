import React, { useContext } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { DoctorGridSkeleton } from './Skeleton'
import TiltCard from './animations/TiltCard'
import MagneticButton from './animations/MagneticButton'

const TopDoctors = () => {
  const navigate = useNavigate()
  const { doctors, doctorsLoading } = useContext(AppContext)

  return (
    <section data-scroll-section className="page-wrap">
      <div data-reveal-header className="text-center mb-12 md:mb-16">
        <p className="section-label">Featured</p>
        <h2 className="section-title">Top doctors to book</h2>
        <p className="section-desc mx-auto">
          Highly rated specialists available for online booking today.
        </p>
      </div>

      {doctorsLoading ? (
        <DoctorGridSkeleton count={8} />
      ) : (
        <div className="w-full grid grid-cols-auto gap-5 gap-y-8">
          {doctors.slice(0, 10).map((item) => (
            <TiltCard
              key={item._id}
              onClick={() => { navigate(`/appointment/${item._id}`); scrollTo(0, 0) }}
              className="glass-card-hover overflow-hidden cursor-pointer group card"
            >
              <div className="relative overflow-hidden">
                <img
                  className="w-full bg-surface-muted object-cover aspect-[4/3] group-hover:scale-105 transition-transform duration-500"
                  src={item.image}
                  alt={item.name}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-transparent opacity-60" />
                <div className={`absolute top-3 right-3 pill ${item.available ? 'bg-success-light text-success' : 'bg-white/10 text-neutral-400'}`}>
                  {item.available ? 'Available' : 'Unavailable'}
                </div>
              </div>
              <div className="p-5">
                <p className="text-h5 text-neutral-100 group-hover:text-accent transition-colors">{item.name}</p>
                <p className="text-body-sm text-neutral-400 mt-1">{item.speciality}</p>
                {item.averageRating > 0 && (
                  <p className="text-small text-accent mt-2">★ {(item.averageRating || 0).toFixed(1)}</p>
                )}
              </div>
            </TiltCard>
          ))}
        </div>
      )}

      <div data-reveal-item className="flex justify-center mt-12">
        <MagneticButton>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => { navigate('/doctors'); scrollTo(0, 0) }}
            className="btn-secondary"
          >
            View all doctors
          </motion.button>
        </MagneticButton>
      </div>
    </section>
  )
}

export default TopDoctors
