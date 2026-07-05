import { z } from 'zod'

export const recommendSpecialtySchema = z.object({
    symptoms: z.string().min(3, 'Please describe your symptoms'),
})

export const aiChatSchema = z.object({
    messages: z.array(z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().min(1),
    })).min(1, 'Messages are required'),
})
