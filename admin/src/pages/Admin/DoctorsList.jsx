import React, { useContext, useEffect } from 'react'
import { motion } from 'framer-motion'
import { AdminContext } from '../../context/AdminContext'
import { DoctorCardSkeleton } from '../../components/Skeleton'

const DoctorsList = () => {
  const { doctors, aToken, getAllDoctors, changeAvailability, doctorsLoading } = useContext(AdminContext)

  useEffect(() => {
    if (aToken) {
      getAllDoctors()
    }
  }, [aToken])

  return (
    <div className="flex-1 p-5 md:p-8">
      <h1 className="text-h3 text-neutral-800 mb-6">All Doctors</h1>

      {doctorsLoading ? (
        <div className="flex flex-wrap gap-4">
          {Array.from({ length: 6 }).map((_, i) => <DoctorCardSkeleton key={i} />)}
        </div>
      ) : (
        <div className="grid grid-cols-auto gap-4 gap-y-6">
          {doctors.map((item, index) => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
              whileHover={{ y: -6, boxShadow: '0 12px 32px -8px rgba(15, 118, 110, 0.18)' }}
              className="card max-w-56 overflow-hidden"
            >
              <img className="w-full bg-primary-50 object-cover aspect-square" src={item.image} alt={item.name} />
              <div className="p-4">
                <p className="text-h5 text-neutral-800">{item.name}</p>
                <p className="text-body-sm text-neutral-500 mt-0.5">{item.speciality}</p>
                <label className="mt-3 flex items-center gap-2 text-body-sm text-neutral-600 cursor-pointer">
                  <input
                    onChange={() => changeAvailability(item._id)}
                    type="checkbox"
                    checked={item.available}
                    className="accent-primary w-4 h-4"
                  />
                  Available
                </label>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}

export default DoctorsList
