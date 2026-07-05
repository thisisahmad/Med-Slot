import { z } from 'zod'

export const loginSchema = z.object({
    email: z.string().min(1, 'Missing Details'),
    password: z.string().min(1, 'Missing Details'),
})

export const appointmentIdSchema = z.object({
    appointmentId: z.string().min(1, 'Missing Details'),
})

export const changeAvailabilitySchema = z.object({
    docId: z.string().min(1, 'Doctor ID missing'),
})

export const updateProfileSchema = z.object({
    fees: z.coerce.number(),
    address: z.object({
        line1: z.string(),
        line2: z.string(),
    }),
    available: z.coerce.boolean(),
    about: z.string(),
})
