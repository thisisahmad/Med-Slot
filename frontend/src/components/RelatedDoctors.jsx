import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'
import TiltCard from './animations/TiltCard'

const RelatedDoctors = ({ speciality, docId }) => {
  const { doctors } = useContext(AppContext)
  const navigate = useNavigate()
  const [relDoc, setRelDoc] = useState([])

  useEffect(() => {
    if (doctors.length > 0 && speciality) {
      setRelDoc(doctors.filter((doc) => doc.speciality === speciality && doc._id !== docId))
    }
  }, [doctors, speciality, docId])

  if (relDoc.length === 0) return null

  return (
    <div className="mt-section pt-section border-t border-white/[0.06]">
      <p className="section-label">Related</p>
      <h2 className="text-h3 text-neutral-100 mb-2">Related doctors</h2>
      <p className="text-body-sm text-neutral-400 mb-8">Other trusted specialists in {speciality}.</p>
      <div className="w-full grid grid-cols-auto gap-5">
        {relDoc.map((item) => (
          <TiltCard
            key={item._id}
            onClick={() => { navigate(`/appointment/${item._id}`); scrollTo(0, 0) }}
            className="glass-card-hover overflow-hidden cursor-pointer group card"
          >
            <img className="w-full bg-surface-muted object-cover aspect-[4/3] group-hover:scale-105 transition-transform duration-500" src={item.image} alt={item.name} />
            <div className="p-4">
              <div className={`flex items-center gap-2 text-small mb-1 ${item.available ? 'text-success' : 'text-neutral-500'}`}>
                <span className={`w-2 h-2 rounded-full ${item.available ? 'bg-success' : 'bg-neutral-600'}`} />
                {item.available ? 'Available' : 'Unavailable'}
              </div>
              <p className="text-h6 text-neutral-100">{item.name}</p>
              <p className="text-small text-neutral-400">{item.speciality}</p>
            </div>
          </TiltCard>
        ))}
      </div>
    </div>
  )
}

export default RelatedDoctors
