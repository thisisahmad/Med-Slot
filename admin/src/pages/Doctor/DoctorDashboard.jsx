import React from 'react'
import { useContext, useEffect } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { assets } from '../../assets/assets'
import { AppContext } from '../../context/AppContext'
import StatCard from '../../components/StatCard'
import StatusBadge, { getAppointmentStatus } from '../../components/StatusBadge'
import { StatGridSkeleton, TableSkeleton } from '../../components/Skeleton'

const DoctorDashboard = () => {
  const { dToken, dashData, getDashData, cancelAppointment, completeAppointment, dashLoading } = useContext(DoctorContext)
  const { slotDateFormat, currency } = useContext(AppContext)

  useEffect(() => {
    if (dToken) {
      getDashData()
    }
  }, [dToken])

  return (
    <div className="flex-1 p-5 md:p-8 max-w-6xl">
      <h1 className="text-h3 text-neutral-800 mb-6">Doctor Dashboard</h1>

      {dashLoading ? (
        <>
          <StatGridSkeleton count={3} />
          <div className="mt-10">
            <TableSkeleton rows={5} cols={4} />
          </div>
        </>
      ) : dashData && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard icon={assets.earning_icon} value={`${currency} ${dashData.earnings}`} label="Earnings" index={0} />
            <StatCard icon={assets.appointments_icon} value={dashData.appointments} label="Appointments" index={1} />
            <StatCard icon={assets.patients_icon} value={dashData.patients} label="Patients" index={2} />
          </div>

          <div className="card mt-10 overflow-hidden">
            <div className="flex items-center gap-3 px-6 py-4 border-b border-neutral-100">
              <img src={assets.list_icon} className="w-5" alt="" />
              <h2 className="text-h5 text-neutral-800">Latest Bookings</h2>
            </div>
            <div className="divide-y divide-neutral-100">
              {dashData.latestAppointments.slice(0, 5).map((item, index) => (
                <div className="flex items-center px-6 py-4 gap-4 hover:bg-neutral-50 transition-colors" key={index}>
                  <img className="rounded-full w-10 h-10 object-cover ring-2 ring-primary/10" src={item.userData.image} alt="" />
                  <div className="flex-1 min-w-0">
                    <p className="text-body-sm font-medium text-neutral-800 truncate">{item.userData.name}</p>
                    <p className="text-small text-neutral-500">Booking on {slotDateFormat(item.slotDate)}</p>
                  </div>
                  {getAppointmentStatus(item) === 'pending' ? (
                    <div className="flex items-center gap-2">
                      <StatusBadge status="pending" />
                      <img onClick={() => cancelAppointment(item._id)} className="w-8 cursor-pointer opacity-70 hover:opacity-100" src={assets.cancel_icon} alt="Cancel" />
                      <img onClick={() => completeAppointment(item._id)} className="w-8 cursor-pointer opacity-70 hover:opacity-100" src={assets.tick_icon} alt="Complete" />
                    </div>
                  ) : (
                    <StatusBadge status={getAppointmentStatus(item)} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default DoctorDashboard
