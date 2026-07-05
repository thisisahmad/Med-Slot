import React from 'react'
import { Link } from 'react-router-dom'
import { specialityData } from '../assets/assets'
import TiltCard from './animations/TiltCard'

const SpecialityMenu = () => {
  return (
    <section id="speciality" data-scroll-section className="page-wrap">
      <div data-reveal-header className="text-center mb-12 md:mb-16">
        <p className="section-label">Specialties</p>
        <h2 className="section-title">Find by speciality</h2>
        <p className="section-desc mx-auto">
          Browse our network of trusted doctors across every major medical field.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-5">
        {specialityData.map((item) => (
          <Link
            key={item.speciality}
            to={`/doctors/${item.speciality}`}
            onClick={() => scrollTo(0, 0)}
            className="group block"
          >
            <TiltCard maxTilt={14} className="glass-card-hover flex flex-col items-center gap-4 p-5 md:p-6 text-center cursor-pointer card">
              <div
                style={{ transform: 'translateZ(28px)' }}
                className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center group-hover:bg-accent/20 group-hover:shadow-glow-accent transition-all duration-300 group-hover:scale-105"
              >
                <img className="w-8 md:w-9 opacity-90" src={item.image} alt={item.speciality} />
              </div>
              <p
                style={{ transform: 'translateZ(16px)' }}
                className="text-small md:text-body-sm font-medium text-neutral-200 leading-tight group-hover:text-accent transition-colors"
              >
                {item.speciality}
              </p>
            </TiltCard>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default SpecialityMenu
