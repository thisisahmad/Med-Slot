import bcrypt from 'bcrypt'
import userModel from "../models/userModel.js";
import appointmentModel from "../models/appointmentModel.js";
import reviewModel from "../models/reviewModel.js";
import jwt from "jsonwebtoken";
import { v2 as cloudinary } from 'cloudinary'
import razorpay from 'razorpay';
import AppError from '../utils/AppError.js'
import asyncHandler from '../utils/asyncHandler.js'
import { bookAppointmentForUser, cancelAppointmentForUser } from '../services/appointmentService.js'

// API to register user
const registerUser = asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt)

    const userData = {
        name,
        email,
        password: hashedPassword,
    }

    const newUser = new userModel(userData)
    const user = await newUser.save()
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)

    res.json({ success: true, token })
})

// API to login user
const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email })

    if (!user) {
        throw new AppError("User does not exist", 200)
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (isMatch) {
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)
        res.json({ success: true, token })
    } else {
        throw new AppError("Invalid credentials", 200)
    }
})

// API to get user profile data
const getProfile = asyncHandler(async (req, res) => {
    const { userId } = req.body
    const userData = await userModel.findById(userId).select('-password')

    res.json({ success: true, userData })
})

// API to update user profile
const updateProfile = asyncHandler(async (req, res) => {
    const { userId, name, phone, address, dob, gender } = req.body
    const imageFile = req.file

    await userModel.findByIdAndUpdate(userId, {
        name,
        phone,
        address: address ? JSON.parse(address) : { line1: '', line2: '' },
        dob,
        gender,
    })

    if (imageFile) {
        const imageUpload = await cloudinary.uploader.upload(imageFile.path, { resource_type: "image" })
        const imageURL = imageUpload.secure_url

        await userModel.findByIdAndUpdate(userId, { image: imageURL })
    }

    res.json({ success: true, message: 'Profile Updated' })
})

// API to book appointment
const bookAppointment = asyncHandler(async (req, res) => {
    const { userId, docId, slotDate, slotTime } = req.body
    const result = await bookAppointmentForUser({ userId, docId, slotDate, slotTime })
    res.json({ success: true, message: result.message })
})

// API to cancel appointment
const cancelAppointment = asyncHandler(async (req, res) => {
    const { userId, appointmentId } = req.body
    const result = await cancelAppointmentForUser({ userId, appointmentId })
    res.json({ success: true, message: result.message })
})

// API to get user appointments for frontend my-appointments page
const listAppointment = asyncHandler(async (req, res) => {
    const { userId } = req.body
    const appointments = await appointmentModel.find({ userId })
    const reviews = await reviewModel.find({ userId }).select('appointmentId')
    const reviewedIds = new Set(reviews.map((r) => r.appointmentId))

    const appointmentsWithReviewFlag = appointments.map((a) => ({
        ...a.toObject(),
        reviewed: reviewedIds.has(a._id.toString()),
    }))

    res.json({ success: true, appointments: appointmentsWithReviewFlag })
})

let razorpayInstance = null

const getRazorpayInstance = () => {
    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
        return null
    }
    if (!razorpayInstance) {
        razorpayInstance = new razorpay({
            key_id: process.env.RAZORPAY_KEY_ID,
            key_secret: process.env.RAZORPAY_KEY_SECRET
        })
    }
    return razorpayInstance
}

// API to make payment of appointment using razorpay
const paymentRazorpay = asyncHandler(async (req, res) => {
    const razorpayClient = getRazorpayInstance()
    if (!razorpayClient) {
        throw new AppError('Razorpay is not configured. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to .env', 200)
    }

    const { appointmentId } = req.body
    const appointmentData = await appointmentModel.findById(appointmentId)

    if (!appointmentData || appointmentData.cancelled) {
        throw new AppError('Appointment Cancelled or not found', 200)
    }

    const options = {
        amount: appointmentData.amount * 100,
        currency: process.env.CURRENCY,
        receipt: appointmentId,
    }

    const order = await razorpayClient.orders.create(options)

    res.json({ success: true, order })
})

// API to verify payment of razorpay
const verifyRazorpay = asyncHandler(async (req, res) => {
    const razorpayClient = getRazorpayInstance()
    if (!razorpayClient) {
        throw new AppError('Razorpay is not configured. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to .env', 200)
    }

    const { razorpay_order_id } = req.body
    const orderInfo = await razorpayClient.orders.fetch(razorpay_order_id)

    if (orderInfo.status === 'paid') {
        await appointmentModel.findByIdAndUpdate(orderInfo.receipt, { payment: true })
        res.json({ success: true, message: "Payment Successful" })
    } else {
        throw new AppError('Payment Failed', 200)
    }
})


export { registerUser, loginUser, getProfile, updateProfile, bookAppointment, listAppointment, cancelAppointment, paymentRazorpay, verifyRazorpay }
