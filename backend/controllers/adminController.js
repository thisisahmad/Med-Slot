import jwt from "jsonwebtoken";
import appointmentModel from "../models/appointmentModel.js";
import doctorModel from "../models/doctorModel.js";
import bcrypt from "bcrypt";
import { v2 as cloudinary } from "cloudinary";
import userModel from "../models/userModel.js"
import AppError from '../utils/AppError.js'
import asyncHandler from '../utils/asyncHandler.js'
import { sendAppointmentCancelledEmail, sendAppointmentCompletedEmail } from '../utils/sendEmail.js'

// API for admin login
const loginAdmin = asyncHandler(async (req, res) => {
    const { email, password } = req.body

    if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
        const token = jwt.sign(email + password, process.env.JWT_SECRET)
        res.json({ success: true, token })
    } else {
        throw new AppError("Invalid credentials", 200)
    }
})

// API for adding Doctor
const addDoctor = asyncHandler(async (req, res) => {
    const { name, email, password, speciality, degree, experience, about, fees, address } = req.body;
    const imageFile = req.file;

    if (!imageFile) {
        throw new AppError("Missing Details", 400);
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const imageUpload = await cloudinary.uploader.upload(imageFile.path, { resource_type: "image" });
    const imageUrl = imageUpload.secure_url;

    const doctorData = {
        name,
        email,
        image: imageUrl,
        password: hashedPassword,
        speciality,
        degree,
        experience,
        about,
        fees,
        address: JSON.parse(address),
        date: Date.now()
    };

    const newDoctor = new doctorModel(doctorData);
    await newDoctor.save();

    res.status(200).json({ success: true, message: "Doctor Added" });
});

// API for appointment cancellation
const appointmentCancel = asyncHandler(async (req, res) => {
    const { appointmentId } = req.body
    const appointmentData = await appointmentModel.findById(appointmentId)

    await appointmentModel.findByIdAndUpdate(appointmentId, { cancelled: true })

    const { docId, slotDate, slotTime } = appointmentData

    const doctorData = await doctorModel.findById(docId)

    let slots_booked = doctorData.slots_booked

    slots_booked[slotDate] = slots_booked[slotDate].filter(e => e !== slotTime)

    await doctorModel.findByIdAndUpdate(docId, { slots_booked })

    sendAppointmentCancelledEmail({
        userEmail: appointmentData.userData?.email,
        userName: appointmentData.userData?.name,
        doctorName: appointmentData.docData?.name,
        slotDate,
        slotTime,
    })

    res.json({ success: true, message: 'Appointment Cancelled' })
})

// API for marking appointment as completed
const appointmentComplete = asyncHandler(async (req, res) => {
    const { appointmentId } = req.body

    const appointmentData = await appointmentModel.findById(appointmentId)

    await appointmentModel.findByIdAndUpdate(appointmentId, { isCompleted: true })

    if (appointmentData) {
        sendAppointmentCompletedEmail({
            userEmail: appointmentData.userData?.email,
            userName: appointmentData.userData?.name,
            doctorName: appointmentData.docData?.name,
            slotDate: appointmentData.slotDate,
            slotTime: appointmentData.slotTime,
        })
    }

    res.json({ success: true, message: 'Appointment Completed' })
})

const allDoctors = asyncHandler(async (req, res) => {
    const doctors = await doctorModel.find({}).select('-password')
    res.json({ success: true, doctors })
})

// API to get all appointments list
const appointmentsAdmin = asyncHandler(async (req, res) => {
    const appointments = await appointmentModel.find({})
    res.json({ success: true, appointments })
})

// API to get dashboard data for admin panel
const adminDashboard = asyncHandler(async (req, res) => {
    const doctors = await doctorModel.find({})
    const users = await userModel.find({})
    const appointments = await appointmentModel.find({})

    const dashData = {
        doctors: doctors.length,
        appointments: appointments.length,
        patients: users.length,
        latestAppointments: appointments.reverse().slice(0, 5)
    }

    res.json({ success: true, dashData })
})


export { loginAdmin, addDoctor, allDoctors, appointmentsAdmin, appointmentCancel, appointmentComplete, adminDashboard }
