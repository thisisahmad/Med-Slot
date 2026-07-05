import { z } from 'zod'

export const loginSchema = z.object({
    email: z.string().min(1, 'Missing Details'),
    password: z.string().min(1, 'Missing Details'),
})

export const addDoctorSchema = z.object({
    name: z.string().min(1, 'Missing Details'),
    email: z.string().email('Please enter a valid email'),
    password: z.string().min(8, 'Please enter a strong password'),
    speciality: z.string().min(1, 'Missing Details'),
    degree: z.string().min(1, 'Missing Details'),
    experience: z.string().min(1, 'Missing Details'),
    about: z.string().min(1, 'Missing Details'),
    fees: z.coerce.number({ message: 'Missing Details' }),
    address: z.string().min(1, 'Missing Details'),
})

export const appointmentIdSchema = z.object({
    appointmentId: z.string().min(1, 'Missing Details'),
})

export const changeAvailabilitySchema = z.object({
    docId: z.string().min(1, 'Doctor ID missing'),
})
