import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { NavLink } from 'react-router-dom'
import { DoctorContext } from '../context/DoctorContext'
import { AdminContext } from '../context/AdminContext'

const Sidebar = () => {
  const { dToken } = useContext(DoctorContext)
  const { aToken } = useContext(AdminContext)

  const linkClass = ({ isActive }) =>
    `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`

  return (
    <aside className="min-h-[calc(100vh-65px)] bg-white/[0.02] border-r border-white/[0.06] w-16 md:w-auto shrink-0">
      {aToken && (
        <ul className="mt-4 space-y-1">
          <NavLink to="/admin-dashboard" className={linkClass}>
            <img className="min-w-5 w-5" src={assets.home_icon} alt="" />
            <p className="hidden md:block">Dashboard</p>
          </NavLink>
          <NavLink to="/all-appointments" className={linkClass}>
            <img className="min-w-5 w-5" src={assets.appointment_icon} alt="" />
            <p className="hidden md:block">Appointments</p>
          </NavLink>
          <NavLink to="/add-doctor" className={linkClass}>
            <img className="min-w-5 w-5" src={assets.add_icon} alt="" />
            <p className="hidden md:block">Add Doctor</p>
          </NavLink>
          <NavLink to="/doctor-list" className={linkClass}>
            <img className="min-w-5 w-5" src={assets.people_icon} alt="" />
            <p className="hidden md:block">Doctors List</p>
          </NavLink>
        </ul>
      )}

      {dToken && (
        <ul className="mt-4 space-y-1">
          <NavLink to="/doctor-dashboard" className={linkClass}>
            <img className="min-w-5 w-5" src={assets.home_icon} alt="" />
            <p className="hidden md:block">Dashboard</p>
          </NavLink>
          <NavLink to="/doctor-appointments" className={linkClass}>
            <img className="min-w-5 w-5" src={assets.appointment_icon} alt="" />
            <p className="hidden md:block">Appointments</p>
          </NavLink>
          <NavLink to="/doctor-profile" className={linkClass}>
            <img className="min-w-5 w-5" src={assets.people_icon} alt="" />
            <p className="hidden md:block">Profile</p>
          </NavLink>
        </ul>
      )}
    </aside>
  )
}

export default Sidebar
