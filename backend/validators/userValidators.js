import { z } from 'zod'

export const registerSchema = z.object({
    name: z.string().min(1, 'Missing Details'),
    email: z.string().email('Please enter a valid email'),
    password: z.string().min(8, 'Please enter a strong password'),
})

export const loginSchema = z.object({
    email: z.string().min(1, 'Missing Details'),
    password: z.string().min(1, 'Missing Details'),
})

export const updateProfileSchema = z.object({
    name: z.string().min(1, 'Data Missing'),
    phone: z.string().min(1, 'Data Missing'),
    address: z.string().optional(),
    dob: z.string().min(1, 'Data Missing'),
    gender: z.string().min(1, 'Data Missing'),
})

export const bookAppointmentSchema = z.object({
    docId: z.string().min(1, 'Missing Details'),
    slotDate: z.string().min(1, 'Missing Details'),
    slotTime: z.string().min(1, 'Missing Details'),
})

export const cancelAppointmentSchema = z.object({
    appointmentId: z.string().min(1, 'Missing Details'),
})

export const paymentRazorpaySchema = z.object({
    appointmentId: z.string().min(1, 'Missing Details'),
})

export const verifyRazorpaySchema = z.object({
    razorpay_order_id: z.string().min(1, 'Missing Details'),
}).passthrough()
