import React, { useContext, useEffect, useMemo, useState } from 'react'
import { assets } from '../../assets/assets'
import { AdminContext } from '../../context/AdminContext'
import { AppContext } from '../../context/AppContext'
import StatCard from '../../components/StatCard'
import StatusBadge, { getAppointmentStatus } from '../../components/StatusBadge'
import { StatGridSkeleton, TableSkeleton } from '../../components/Skeleton'
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'

const CHART_COLORS = ['#2DD4BF', '#FBBF24', '#F87171', '#5EEAD4', '#8B5CF6', '#EC4899']

const chartTooltipStyle = {
  backgroundColor: '#0d1424',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '10px',
  color: '#F1F5F9',
}

const axisTick = { fontSize: 11, fill: '#94A3B8' }

const aggregateAppointments = (appointments) => {
  const byDate = {}
  const bySpecialty = {}
  let completed = 0
  let cancelled = 0

  appointments.forEach((a) => {
    const dateKey = a.slotDate?.replace(/_/g, '/') || 'Unknown'
    byDate[dateKey] = (byDate[dateKey] || 0) + 1

    const specialty = a.docData?.speciality || 'Other'
    bySpecialty[specialty] = (bySpecialty[specialty] || 0) + 1

    if (a.cancelled) cancelled += 1
    else if (a.isCompleted) completed += 1
  })

  const overTime = Object.entries(byDate)
    .slice(-14)
    .map(([date, count]) => ({ date, count }))

  const bySpecialtyChart = Object.entries(bySpecialty)
    .map(([specialty, count]) => ({ specialty, count }))
    .sort((a, b) => b.count - a.count)

  const statusPie = [
    { name: 'Completed', value: completed },
    { name: 'Cancelled', value: cancelled },
    { name: 'Pending', value: appointments.length - completed - cancelled },
  ].filter((d) => d.value > 0)

  return { overTime, bySpecialtyChart, statusPie }
}

const Dashboard = () => {
  const { aToken, getDashData, cancelAppointment, dashData, dashLoading, getAllAppointments, appointments, appointmentsLoading } = useContext(AdminContext)
  const { slotDateFormat } = useContext(AppContext)
  const [chartsReady, setChartsReady] = useState(false)

  useEffect(() => {
    if (aToken) {
      getDashData()
      getAllAppointments()
    }
  }, [aToken])

  useEffect(() => {
    if (!appointmentsLoading) setChartsReady(true)
  }, [appointmentsLoading])

  const chartData = useMemo(() => aggregateAppointments(appointments), [appointments])

  return (
    <div className="flex-1 p-5 md:p-8 max-w-6xl">
      <h1 className="text-h3 text-neutral-800 mb-6">Admin Dashboard</h1>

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
            <StatCard icon={assets.doctor_icon} value={dashData.doctors} label="Doctors" index={0} />
            <StatCard icon={assets.appointments_icon} value={dashData.appointments} label="Appointments" index={1} />
            <StatCard icon={assets.patients_icon} value={dashData.patients} label="Patients" index={2} />
          </div>

          {chartsReady && appointments.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">
              <div className="card p-5">
                <h2 className="text-h5 text-neutral-800 mb-4">Appointments Over Time</h2>
                <ResponsiveContainer width="100%" height={240}>
                  <LineChart data={chartData.overTime}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                    <XAxis dataKey="date" tick={axisTick} stroke="rgba(255,255,255,0.15)" />
                    <YAxis allowDecimals={false} tick={axisTick} stroke="rgba(255,255,255,0.15)" />
                    <Tooltip contentStyle={chartTooltipStyle} />
                    <Line type="monotone" dataKey="count" stroke="#2DD4BF" strokeWidth={2} dot={{ r: 3, fill: '#2DD4BF' }} name="Appointments" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="card p-5">
                <h2 className="text-h5 text-neutral-800 mb-4">By Specialty</h2>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={chartData.bySpecialtyChart} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                    <XAxis type="number" allowDecimals={false} tick={axisTick} stroke="rgba(255,255,255,0.15)" />
                    <YAxis type="category" dataKey="specialty" width={110} tick={axisTick} stroke="rgba(255,255,255,0.15)" />
                    <Tooltip contentStyle={chartTooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
                    <Bar dataKey="count" fill="#2DD4BF" radius={[0, 4, 4, 0]} name="Appointments" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="card p-5 lg:col-span-2 max-w-md mx-auto lg:mx-0">
                <h2 className="text-h5 text-neutral-800 mb-4">Status Breakdown</h2>
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie
                      data={chartData.statusPie}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      {chartData.statusPie.map((_, i) => (
                        <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={chartTooltipStyle} />
                    <Legend wrapperStyle={{ color: '#94A3B8' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          <div className="card mt-10 overflow-hidden">
            <div className="flex items-center gap-3 px-6 py-4 border-b border-neutral-100">
              <img src={assets.list_icon} className="w-5" alt="" />
              <h2 className="text-h5 text-neutral-800">Latest Bookings</h2>
            </div>
            <div className="divide-y divide-neutral-100">
              {dashData.latestAppointments.slice(0, 5).map((item, index) => (
                <div className="flex items-center px-6 py-4 gap-4 hover:bg-neutral-50 transition-colors" key={index}>
                  <img className="rounded-full w-10 h-10 object-cover ring-2 ring-primary/10" src={item.docData.image} alt="" />
                  <div className="flex-1 min-w-0">
                    <p className="text-body-sm font-medium text-neutral-800 truncate">{item.docData.name}</p>
                    <p className="text-small text-neutral-500">Booking on {slotDateFormat(item.slotDate)}</p>
                  </div>
                  {getAppointmentStatus(item) === 'pending' ? (
                    <div className="flex items-center gap-2">
                      <StatusBadge status="pending" />
                      <img
                        onClick={() => cancelAppointment(item._id)}
                        className="w-8 cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
                        src={assets.cancel_icon}
                        alt="Cancel"
                      />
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

export default Dashboard

