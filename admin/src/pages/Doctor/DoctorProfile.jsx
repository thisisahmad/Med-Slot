import React, { useContext, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { DoctorContext } from '../../context/DoctorContext'
import { AppContext } from '../../context/AppContext'
import { toast } from 'react-toastify'
import axios from 'axios'

const DoctorProfile = () => {
    const { dToken, profileData, setProfileData, getProfileData, backendUrl } = useContext(DoctorContext)
    const { currency } = useContext(AppContext)
    const [isEdit, setIsEdit] = useState(false)

    const updateProfile = async () => {
        try {
            const updateData = {
                address: profileData.address,
                fees: profileData.fees,
                about: profileData.about,
                available: profileData.available
            }

            const { data } = await axios.post(backendUrl + '/api/doctor/update-profile', updateData, { headers: { dToken } })

            if (data.success) {
                toast.success(data.message)
                setIsEdit(false)
                getProfileData()
            } else {
                toast.error(data.message)
            }

            setIsEdit(false)
        } catch (error) {
            toast.error(error.message)
            console.log(error)
        }
    }

    useEffect(() => {
        if (dToken) {
            getProfileData()
        }
    }, [dToken])

    return profileData && (
        <div className="flex-1 p-5 md:p-8 max-w-4xl">
            <h1 className="text-h3 text-neutral-800 mb-6">My Profile</h1>

            <div className="flex flex-col sm:flex-row gap-6 items-start">
                <img
                    className="w-full sm:max-w-56 rounded-card object-cover bg-accent/10 border border-accent/20"
                    src={profileData.image}
                    alt={profileData.name}
                />

                <div className="card flex-1 p-6 md:p-8">
                    <p className="text-h3 text-neutral-800 font-medium">{profileData.name}</p>
                    <div className="flex items-center gap-2 mt-2 text-neutral-500 flex-wrap">
                        <p>{profileData.degree} — {profileData.speciality}</p>
                        <span className="inline-flex items-center px-3 py-0.5 rounded-button text-small bg-white/[0.06] border border-white/[0.1] text-neutral-600">
                            {profileData.experience}
                        </span>
                    </div>

                    <div className="mt-5">
                        <p className="text-body-sm font-medium text-neutral-700 mb-1.5">About</p>
                        {isEdit ? (
                            <textarea
                                onChange={(e) => setProfileData(prev => ({ ...prev, about: e.target.value }))}
                                className="input-field resize-none"
                                rows={6}
                                value={profileData.about}
                            />
                        ) : (
                            <p className="text-body-sm text-neutral-500 leading-relaxed max-w-2xl">{profileData.about}</p>
                        )}
                    </div>

                    <div className="mt-5 flex items-center gap-2 text-body-sm">
                        <span className="text-neutral-500">Appointment fee:</span>
                        {isEdit ? (
                            <input
                                type="number"
                                onChange={(e) => setProfileData(prev => ({ ...prev, fees: e.target.value }))}
                                value={profileData.fees}
                                className="input-field !w-28 !py-1.5"
                            />
                        ) : (
                            <span className="text-accent font-semibold">{currency} {profileData.fees}</span>
                        )}
                    </div>

                    <div className="mt-4">
                        <p className="text-body-sm font-medium text-neutral-700 mb-1.5">Address</p>
                        {isEdit ? (
                            <div className="space-y-2 max-w-sm">
                                <input
                                    type="text"
                                    onChange={(e) => setProfileData(prev => ({ ...prev, address: { ...prev.address, line1: e.target.value } }))}
                                    value={profileData.address.line1}
                                    className="input-field !py-1.5"
                                />
                                <input
                                    type="text"
                                    onChange={(e) => setProfileData(prev => ({ ...prev, address: { ...prev.address, line2: e.target.value } }))}
                                    value={profileData.address.line2}
                                    className="input-field !py-1.5"
                                />
                            </div>
                        ) : (
                            <p className="text-body-sm text-neutral-500">
                                {profileData.address.line1}<br />{profileData.address.line2}
                            </p>
                        )}
                    </div>

                    <label className="mt-5 flex items-center gap-2 text-body-sm text-neutral-600 cursor-pointer w-fit">
                        <input
                            type="checkbox"
                            onChange={() => isEdit && setProfileData(prev => ({ ...prev, available: !prev.available }))}
                            checked={profileData.available}
                            className="accent-accent w-4 h-4"
                        />
                        Available for appointments
                    </label>

                    <div className="mt-6 pt-5 border-t border-white/[0.06]">
                        {isEdit ? (
                            <motion.button whileTap={{ scale: 0.97 }} onClick={updateProfile} className="btn-primary text-body-sm">
                                Save changes
                            </motion.button>
                        ) : (
                            <motion.button
                                whileTap={{ scale: 0.97 }}
                                onClick={() => setIsEdit(prev => !prev)}
                                className="px-6 py-2.5 rounded-button text-body-sm border border-accent/40 text-accent hover:bg-accent/10 transition-colors"
                            >
                                Edit profile
                            </motion.button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DoctorProfile
