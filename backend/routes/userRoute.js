import express from 'express';
import { registerUser, loginUser, getProfile, updateProfile, bookAppointment, listAppointment, cancelAppointment, paymentRazorpay, verifyRazorpay } from '../controllers/userController.js';
import { chatAssistant } from '../controllers/aiController.js';
import { addReview } from '../controllers/reviewController.js';
import authUser from '../middlewares/authUser.js';
import upload from '../middlewares/multer.js';
import validate from '../middlewares/validate.js';
import authLimiter from '../middlewares/authLimiter.js';
import aiChatLimiter from '../middlewares/aiChatLimiter.js';
import { aiChatSchema } from '../validators/aiValidators.js';
import { addReviewSchema } from '../validators/reviewValidators.js';
import {
    registerSchema,
    loginSchema,
    updateProfileSchema,
    bookAppointmentSchema,
    cancelAppointmentSchema,
    paymentRazorpaySchema,
    verifyRazorpaySchema,
} from '../validators/userValidators.js';

const userRouter = express.Router();

userRouter.post("/register", authLimiter, validate(registerSchema), registerUser)
userRouter.post("/login", authLimiter, validate(loginSchema), loginUser)
userRouter.get("/get-profile", authUser, getProfile)
userRouter.post("/update-profile", upload.single('image'), authUser, validate(updateProfileSchema), updateProfile)
userRouter.post("/book-appointment", authUser, validate(bookAppointmentSchema), bookAppointment)
userRouter.get("/appointments", authUser, listAppointment)
userRouter.post("/cancel-appointment", authUser, validate(cancelAppointmentSchema), cancelAppointment)
userRouter.post("/payment-razorpay", authUser, validate(paymentRazorpaySchema), paymentRazorpay)
userRouter.post("/verifyRazorpay", authUser, validate(verifyRazorpaySchema), verifyRazorpay)
userRouter.post("/ai-chat", aiChatLimiter, authUser, validate(aiChatSchema), chatAssistant)
userRouter.post("/add-review", authUser, validate(addReviewSchema), addReview)

export default userRouter;
