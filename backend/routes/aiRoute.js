import express from 'express'
import { recommendSpecialty } from '../controllers/aiController.js'
import validate from '../middlewares/validate.js'
import authLimiter from '../middlewares/authLimiter.js'
import { recommendSpecialtySchema } from '../validators/aiValidators.js'

const aiRouter = express.Router()

aiRouter.post('/recommend-specialty', authLimiter, validate(recommendSpecialtySchema), recommendSpecialty)

export default aiRouter
