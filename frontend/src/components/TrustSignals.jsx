import React from 'react'
import CountUp from './animations/CountUp'
import TiltCard from './animations/TiltCard'

const stats = [
  { value: '500+', label: 'Verified Doctors' },
  { value: '10k+', label: 'Appointments Booked' },
  { value: '4.8', label: 'Average Rating' },
  { value: '50+', label: 'Specialties Covered' },
]

const TrustSignals = () => {
  return (
    <section data-scroll-section className="py-section-sm">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
        {stats.map((stat) => (
          <TiltCard
            key={stat.label}
            maxTilt={8}
            className="glass-card-hover flex flex-col items-center text-center p-6 md:p-8 card"
          >
            <p className="text-h2 md:text-h1 text-gradient-accent font-bold font-display">
              <CountUp value={stat.value} />
            </p>
            <p className="text-body-sm text-neutral-400 mt-2">{stat.label}</p>
          </TiltCard>
        ))}
      </div>
    </section>
  )
}

export default TrustSignals
