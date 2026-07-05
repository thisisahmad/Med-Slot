import React, { useContext, useState } from 'react'
import { motion } from 'framer-motion'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'

const MyProfile = () => {
  const [isEdit, setIsEdit] = useState(false)
  const [image, setImage] = useState(false)
  const { token, backendUrl, userData, setUserData, loadUserProfileData } = useContext(AppContext)

  const updateUserProfileData = async () => {
    try {
      const formData = new FormData()
      formData.append('name', userData.name)
      formData.append('phone', userData.phone)
      formData.append('address', JSON.stringify(userData.address))
      formData.append('gender', userData.gender)
      formData.append('dob', userData.dob)
      image && formData.append('image', image)

      const { data } = await axios.post(backendUrl + '/api/user/update-profile', formData, { headers: { token } })

      if (data.success) {
        toast.success(data.message)
        await loadUserProfileData()
        setIsEdit(false)
        setImage(false)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  if (!userData) return null

  return (
    <div className="page-wrap max-w-2xl">
      <p className="section-label">Account</p>
      <h1 className="section-title mb-8">My Profile</h1>

      <div className="glass-card p-6 md:p-8 card space-y-8">
        <div className="flex items-start gap-6">
          {isEdit ? (
            <label htmlFor="image" className="cursor-pointer group relative">
              <img className="w-28 h-28 rounded-2xl object-cover ring-2 ring-accent/30 opacity-80" src={image ? URL.createObjectURL(image) : userData.image} alt="" />
              <div className="absolute inset-0 flex items-center justify-center bg-void/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity">
                <img className="w-8" src={assets.upload_icon} alt="" />
              </div>
              <input onChange={(e) => setImage(e.target.files[0])} type="file" id="image" hidden />
            </label>
          ) : (
            <img className="w-28 h-28 rounded-2xl object-cover ring-2 ring-accent/20" src={userData.image} alt="" />
          )}

          <div className="flex-1">
            {isEdit ? (
              <input
                className="input-field text-h4 font-display !py-2"
                type="text"
                onChange={(e) => setUserData((prev) => ({ ...prev, name: e.target.value }))}
                value={userData.name}
              />
            ) : (
              <p className="text-h3 text-neutral-50 font-display">{userData.name}</p>
            )}
            <p className="text-body-sm text-accent mt-1">{userData.email}</p>
          </div>
        </div>

        <div>
          <p className="text-small uppercase tracking-wider text-neutral-500 mb-4">Contact information</p>
          <div className="grid sm:grid-cols-[120px_1fr] gap-y-4 gap-x-4 text-body-sm">
            <p className="text-neutral-500">Phone</p>
            {isEdit ? (
              <input className="input-field !py-2" type="text" onChange={(e) => setUserData((prev) => ({ ...prev, phone: e.target.value }))} value={userData.phone} />
            ) : (
              <p className="text-neutral-200">{userData.phone || '—'}</p>
            )}

            <p className="text-neutral-500">Address</p>
            {isEdit ? (
              <div className="space-y-2">
                <input className="input-field !py-2" type="text" onChange={(e) => setUserData((prev) => ({ ...prev, address: { ...(prev.address || {}), line1: e.target.value } }))} value={userData.address?.line1 || ''} placeholder="Line 1" />
                <input className="input-field !py-2" type="text" onChange={(e) => setUserData((prev) => ({ ...prev, address: { ...(prev.address || {}), line2: e.target.value } }))} value={userData.address?.line2 || ''} placeholder="Line 2" />
              </div>
            ) : (
              <p className="text-neutral-300">{userData.address?.line1}<br />{userData.address?.line2}</p>
            )}
          </div>
        </div>

        <div>
          <p className="text-small uppercase tracking-wider text-neutral-500 mb-4">Basic information</p>
          <div className="grid sm:grid-cols-[120px_1fr] gap-y-4 gap-x-4 text-body-sm">
            <p className="text-neutral-500">Gender</p>
            {isEdit ? (
              <select className="input-field !py-2 max-w-[140px]" onChange={(e) => setUserData((prev) => ({ ...prev, gender: e.target.value }))} value={userData.gender}>
                <option value="Not Selected">Not Selected</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            ) : (
              <p className="text-neutral-200">{userData.gender}</p>
            )}

            <p className="text-neutral-500">Birthday</p>
            {isEdit ? (
              <input className="input-field !py-2 max-w-[180px]" type="date" onChange={(e) => setUserData((prev) => ({ ...prev, dob: e.target.value }))} value={userData.dob} />
            ) : (
              <p className="text-neutral-200">{userData.dob || '—'}</p>
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-white/[0.06]">
          {isEdit ? (
            <div className="flex gap-3">
              <motion.button whileTap={{ scale: 0.98 }} onClick={updateUserProfileData} className="btn-primary">Save changes</motion.button>
              <motion.button whileTap={{ scale: 0.98 }} onClick={() => { setIsEdit(false); setImage(false) }} className="btn-secondary">Cancel</motion.button>
            </div>
          ) : (
            <motion.button whileTap={{ scale: 0.98 }} onClick={() => setIsEdit(true)} className="btn-secondary">Edit profile</motion.button>
          )}
        </div>
      </div>
    </div>
  )
}

export default MyProfile
