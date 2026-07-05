import React, { useContext, useState, useEffect } from 'react'
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { DoctorGridSkeleton } from '../components/Skeleton'
import TiltCard from '../components/animations/TiltCard'

const Doctors = () => {
  const { speciality } = useParams()
  const [filterDoc, setFilterDoc] = useState([])
  const [showFilter, setShowFilter] = useState(false)
  const [search, setSearch] = useState('')
  const navigate = useNavigate()
  const { doctors, doctorsLoading } = useContext(AppContext)

  const specialties = [
    'General physician', 'Gynecologist', 'Dermatologist',
    'Pediatricians', 'Neurologist', 'Gastroenterologist',
  ]

  useEffect(() => {
    let list = doctors
    if (speciality) {
      list = list.filter((doc) => doc.speciality === speciality)
    }
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (doc) => doc.name.toLowerCase().includes(q) || doc.speciality.toLowerCase().includes(q)
      )
    }
    setFilterDoc(list)
  }, [doctors, speciality, search])

  const filterBtnClass = (name) =>
    `w-full sm:w-auto px-4 py-2.5 rounded-input text-body-sm transition-all cursor-pointer border ${
      speciality === name
        ? 'bg-accent/15 text-accent border-accent/40 font-medium shadow-glow-accent'
        : 'border-white/10 text-neutral-400 hover:border-accent/30 hover:text-neutral-200'
    }`

  return (
    <div className="page-wrap">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="section-label">Directory</p>
        <h1 className="section-title">Browse doctors</h1>
        <p className="section-desc">Find the right specialist for your needs on MedSot.</p>
      </motion.div>

      <div className="mt-10 glass-card p-4 md:p-5 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
        <div className="relative flex-1">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or specialty..."
            className="input-field !pl-11"
          />
        </div>
        <button
          onClick={() => setShowFilter(!showFilter)}
          className="sm:hidden btn-secondary !py-2.5"
        >
          {showFilter ? 'Hide filters' : 'Filters'}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row items-start gap-8 mt-8">
        <div className={`flex-col gap-2 min-w-[200px] ${showFilter ? 'flex' : 'hidden sm:flex'}`}>
          <p className="text-small text-neutral-500 uppercase tracking-wider mb-2 px-1">Specialty</p>
          <button
            onClick={() => navigate('/doctors')}
            className={`w-full text-left px-4 py-2.5 rounded-input text-body-sm border transition-all ${
              !speciality ? 'bg-accent/15 text-accent border-accent/40' : 'border-white/10 text-neutral-400 hover:border-accent/30'
            }`}
          >
            All doctors
          </button>
          {specialties.map((name) => (
            <button
              key={name}
              onClick={() => speciality === name ? navigate('/doctors') : navigate(`/doctors/${name}`)}
              className={filterBtnClass(name)}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="w-full">
          {doctorsLoading ? (
            <DoctorGridSkeleton count={6} />
          ) : filterDoc.length === 0 ? (
            <div className="glass-card p-12 text-center text-neutral-400">
              No doctors match your search. Try a different filter.
            </div>
          ) : (
            <LayoutGroup>
              <motion.div layout className="w-full grid grid-cols-auto gap-5 gap-y-8">
                <AnimatePresence mode="popLayout">
                  {filterDoc.map((item) => (
                    <motion.div
                      layout
                      key={item._id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                    >
                      <TiltCard
                        onClick={() => { navigate(`/appointment/${item._id}`); scrollTo(0, 0) }}
                        className="glass-card-hover overflow-hidden cursor-pointer group card h-full"
                      >
                        <div className="relative overflow-hidden">
                          <img
                            className="w-full bg-surface-muted object-cover aspect-[4/3] group-hover:scale-105 transition-transform duration-500"
                            src={item.image}
                            alt={item.name}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-void/70 to-transparent" />
                          <div className={`absolute top-3 right-3 pill ${item.available ? 'bg-success-light text-success' : 'bg-white/10 text-neutral-400'}`}>
                            {item.available ? 'Available' : 'Unavailable'}
                          </div>
                        </div>
                        <div className="p-5">
                          <p className="text-h5 text-neutral-100 group-hover:text-accent transition-colors">{item.name}</p>
                          <p className="text-body-sm text-neutral-400 mt-1">{item.speciality}</p>
                        </div>
                      </TiltCard>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </LayoutGroup>
          )}
        </div>
      </div>
    </div>
  )
}

export default Doctors
