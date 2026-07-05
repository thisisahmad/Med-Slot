import userModel from '../models/userModel.js'
import doctorModel from '../models/doctorModel.js'
import appointmentModel from '../models/appointmentModel.js'
import AppError from '../utils/AppError.js'
import {
    sendAppointmentBookedEmail,
    sendAppointmentCancelledEmail,
} from '../utils/sendEmail.js'

export async function searchDoctors({ speciality } = {}) {
    const filter = speciality ? { speciality } : {}
    const doctors = await doctorModel.find(filter).select('name speciality fees available')

    return doctors.map((doc) => ({
        id: doc._id.toString(),
        name: doc.name,
        speciality: doc.speciality,
        fees: doc.fees,
        available: doc.available,
    }))
}

export async function checkDoctorAvailability({ docId, slotDate }) {
    const docData = await doctorModel.findById(docId).select('name slots_booked available')

    if (!docData) {
        throw new AppError('Doctor not found', 404)
    }

    return {
        docId,
        doctorName: docData.name,
        slotDate,
        bookedSlots: docData.slots_booked?.[slotDate] || [],
        available: docData.available,
    }
}

export async function bookAppointmentForUser({ userId, docId, slotDate, slotTime }) {
    const docData = await doctorModel.findById(docId).select('-password')

    if (!docData) {
        throw new AppError('Doctor Not Available', 200)
    }

    if (!docData.available) {
        throw new AppError('Doctor Not Available', 200)
    }

    const slots_booked = docData.slots_booked || {}

    if (slots_booked[slotDate]) {
        if (slots_booked[slotDate].includes(slotTime)) {
            throw new AppError('Slot Not Available', 200)
        }
        slots_booked[slotDate].push(slotTime)
    } else {
        slots_booked[slotDate] = [slotTime]
    }

    const userData = await userModel.findById(userId).select('-password')
    const docDataForAppointment = docData.toObject()
    delete docDataForAppointment.slots_booked

    const appointmentData = {
        userId,
        docId,
        userData,
        docData: docDataForAppointment,
        amount: docData.fees,
        slotTime,
        slotDate,
        date: Date.now(),
    }

    const newAppointment = new appointmentModel(appointmentData)
    await newAppointment.save()
    await doctorModel.findByIdAndUpdate(docId, { slots_booked })

    sendAppointmentBookedEmail({
        userEmail: userData?.email,
        userName: userData?.name,
        doctorName: docData.name,
        slotDate,
        slotTime,
        amount: docData.fees,
        currency: process.env.CURRENCY,
    })

    return {
        message: 'Appointment Booked',
        appointmentId: newAppointment._id.toString(),
        doctorName: docData.name,
        slotDate,
        slotTime,
        amount: docData.fees,
    }
}

export async function cancelAppointmentForUser({ userId, appointmentId }) {
    const appointmentData = await appointmentModel.findById(appointmentId)

    if (!appointmentData) {
        throw new AppError('Unauthorized action', 200)
    }

    if (appointmentData.userId !== userId) {
        throw new AppError('Unauthorized action', 200)
    }

    if (appointmentData.cancelled) {
        throw new AppError('Appointment already cancelled', 200)
    }

    await appointmentModel.findByIdAndUpdate(appointmentId, { cancelled: true })

    const { docId, slotDate, slotTime } = appointmentData
    const doctorData = await doctorModel.findById(docId)

    if (doctorData) {
        const slots_booked = doctorData.slots_booked || {}
        if (slots_booked[slotDate]) {
            slots_booked[slotDate] = slots_booked[slotDate].filter((e) => e !== slotTime)
            await doctorModel.findByIdAndUpdate(docId, { slots_booked })
        }
    }

    sendAppointmentCancelledEmail({
        userEmail: appointmentData.userData?.email,
        userName: appointmentData.userData?.name,
        doctorName: appointmentData.docData?.name,
        slotDate,
        slotTime,
    })

    return {
        message: 'Appointment Cancelled',
        appointmentId,
        doctorName: appointmentData.docData?.name,
        slotDate,
        slotTime,
    }
}

export async function getUserAppointmentsSummary(userId) {
    const appointments = await appointmentModel
        .find({ userId, cancelled: false })
        .sort({ date: -1 })
        .limit(10)

    return appointments.map((a) => ({
        appointmentId: a._id.toString(),
        doctorName: a.docData?.name,
        speciality: a.docData?.speciality,
        slotDate: a.slotDate,
        slotTime: a.slotTime,
        amount: a.amount,
        payment: a.payment,
    }))
}
