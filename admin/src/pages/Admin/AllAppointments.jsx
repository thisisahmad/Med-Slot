import React, { useEffect } from 'react'
import { assets } from '../../assets/assets'
import { useContext } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { AppContext } from '../../context/AppContext'
import StatusBadge, { getAppointmentStatus } from '../../components/StatusBadge'
import { TableSkeleton } from '../../components/Skeleton'

const AllAppointments = () => {
  const { aToken, appointments, cancelAppointment, completeAppointment, getAllAppointments, appointmentsLoading } = useContext(AdminContext)
  const { calculateAge, slotDateFormat, currency } = useContext(AppContext)

  useEffect(() => {
    if (aToken) {
      getAllAppointments()
    }
  }, [aToken])

  return (
    <div className="flex-1 p-5 md:p-8 max-w-6xl">
      <h1 className="text-h3 text-neutral-800 mb-6">All Appointments</h1>

      {appointmentsLoading ? (
        <TableSkeleton rows={8} cols={7} />
      ) : (
        <div className="card overflow-hidden text-body-sm">
          <div className="hidden sm:grid grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1.5fr] py-3 px-6 border-b border-neutral-100 bg-neutral-50/50">
            <p className="table-header">#</p>
            <p className="table-header">Patient</p>
            <p className="table-header">Age</p>
            <p className="table-header">Date & Time</p>
            <p className="table-header">Doctor</p>
            <p className="table-header">Fees</p>
            <p className="table-header">Status</p>
          </div>

          {appointments.map((item, index) => (
            <div
              className="flex flex-wrap justify-between max-sm:gap-3 sm:grid sm:grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1.5fr] items-center text-neutral-600 py-4 px-6 border-b border-neutral-100 last:border-0 hover:bg-neutral-50/80 transition-colors"
              key={item._id || index}
            >
              <p className="max-sm:hidden text-neutral-400">{index + 1}</p>
              <div className="flex items-center gap-2 min-w-0">
                <img src={item.userData.image} className="w-8 h-8 rounded-full object-cover ring-1 ring-neutral-200" alt="" />
                <p className="font-medium text-neutral-800 truncate">{item.userData.name}</p>
              </div>
              <p className="max-sm:hidden">{calculateAge(item.userData.dob)}</p>
              <p className="text-body-sm">{slotDateFormat(item.slotDate)} · {item.slotTime}</p>
              <div className="flex items-center gap-2 min-w-0">
                <img src={item.docData.image} className="w-8 h-8 rounded-full object-cover bg-neutral-100" alt="" />
                <p className="truncate">{item.docData.name}</p>
              </div>
              <p className="font-medium text-neutral-800">{currency}{item.amount}</p>
              <div className="flex items-center gap-2">
                <StatusBadge status={getAppointmentStatus(item)} />
                {getAppointmentStatus(item) === 'pending' && (
                  <div className="flex gap-1">
                    <img onClick={() => cancelAppointment(item._id)} className="w-8 cursor-pointer opacity-70 hover:opacity-100" src={assets.cancel_icon} alt="Cancel" />
                    <img onClick={() => completeAppointment(item._id)} className="w-8 cursor-pointer opacity-70 hover:opacity-100" src={assets.tick_icon} alt="Complete" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default AllAppointments
