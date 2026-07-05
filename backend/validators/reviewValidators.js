import { z } from 'zod'

export const addReviewSchema = z.object({
    appointmentId: z.string().min(1, 'Missing Details'),
    rating: z.number().int().min(1).max(5),
    comment: z.string().max(500).optional(),
})
