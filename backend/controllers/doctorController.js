import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import doctorModel from "../models/doctorModel.js";
import appointmentModel from "../models/appointmentModel.js";
import AppError from '../utils/AppError.js'
import asyncHandler from '../utils/asyncHandler.js'
import { getReviewStatsByDoctor, attachReviewStats } from '../utils/reviewStats.js'
import { sendAppointmentCancelledEmail, sendAppointmentCompletedEmail } from '../utils/sendEmail.js'

// Doctor login
const loginDoctor = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const user = await doctorModel.findOne({ email });

    if (!user) {
        throw new AppError("Invalid credentials", 401);
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw new AppError("Invalid credentials", 401);
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    res.json({ success: true, token });
});

// Get doctor's appointments
const appointmentsDoctor = asyncHandler(async (req, res) => {
    const docId = req.user.id;
    const appointments = await appointmentModel.find({ docId });
    res.json({ success: true, appointments });
});

// Cancel appointment
const appointmentCancel = asyncHandler(async (req, res) => {
    const docId = req.user.id;
    const { appointmentId } = req.body;

    const appointment = await appointmentModel.findById(appointmentId);
    if (!appointment || appointment.docId.toString() !== docId) {
        throw new AppError("Invalid doctor or appointment", 403);
    }

    await appointmentModel.findByIdAndUpdate(appointmentId, { cancelled: true });

    sendAppointmentCancelledEmail({
        userEmail: appointment.userData?.email,
        userName: appointment.userData?.name,
        doctorName: appointment.docData?.name,
        slotDate: appointment.slotDate,
        slotTime: appointment.slotTime,
    });

    res.json({ success: true, message: "Appointment Cancelled" });
});

// Complete appointment
const appointmentComplete = asyncHandler(async (req, res) => {
    const docId = req.user.id;
    const { appointmentId } = req.body;

    const appointment = await appointmentModel.findById(appointmentId);
    if (!appointment || appointment.docId.toString() !== docId) {
        throw new AppError("Invalid doctor or appointment", 403);
    }

    await appointmentModel.findByIdAndUpdate(appointmentId, { isCompleted: true });

    sendAppointmentCompletedEmail({
        userEmail: appointment.userData?.email,
        userName: appointment.userData?.name,
        doctorName: appointment.docData?.name,
        slotDate: appointment.slotDate,
        slotTime: appointment.slotTime,
    });

    res.json({ success: true, message: "Appointment Completed" });
});

// Get all doctors (for frontend list)
const doctorList = asyncHandler(async (req, res) => {
    const doctors = await doctorModel.find({}).select("-password -email");
    const statsMap = await getReviewStatsByDoctor();
    const doctorsWithRatings = doctors.map((doc) => attachReviewStats(doc, statsMap));
    res.json({ success: true, doctors: doctorsWithRatings });
});

// Toggle doctor's availability
const changeAvailability = asyncHandler(async (req, res) => {
    const { docId } = req.body;

    const doctor = await doctorModel.findById(docId);

    if (!doctor) {
        throw new AppError("Doctor not found", 404);
    }

    doctor.available = !doctor.available;
    await doctor.save();

    res.json({ success: true, message: "Availability changed successfully" });
});

// Get doctor's profile
const doctorProfile = asyncHandler(async (req, res) => {
    const docId = req.user.id;
    const profile = await doctorModel.findById(docId).select("-password");
    const statsMap = await getReviewStatsByDoctor();
    const profileWithRating = attachReviewStats(profile, statsMap);
    res.json({ success: true, profileData: profileWithRating });
});

// Update doctor's profile
const updateDoctorProfile = asyncHandler(async (req, res) => {
    const docId = req.user.id;
    const { fees, address, available, about } = req.body;

    await doctorModel.findByIdAndUpdate(docId, {
        fees,
        address,
        available,
        about,
    });

    res.json({ success: true, message: "Profile Updated" });
});

// Get dashboard data
const doctorDashboard = asyncHandler(async (req, res) => {
    const docId = req.user.id;
    const appointments = await appointmentModel.find({ docId });

    let earnings = 0;
    const patientSet = new Set();

    appointments.forEach((a) => {
        if (a.isCompleted || a.payment) earnings += a.amount;
        patientSet.add(a.userId.toString());
    });

    const dashData = {
        earnings,
        appointments: appointments.length,
        patients: patientSet.size,
        latestAppointments: appointments.reverse().slice(0, 5),
    };

    res.json({ success: true, dashData });
});

export {
    loginDoctor,
    appointmentsDoctor,
    appointmentCancel,
    appointmentComplete,
    doctorList,
    changeAvailability,
    doctorProfile,
    updateDoctorProfile,
    doctorDashboard,
};
