import express from 'express';
import { loginDoctor, appointmentsDoctor, appointmentCancel, doctorList, appointmentComplete, doctorDashboard, doctorProfile, updateDoctorProfile, changeAvailability } from '../controllers/doctorController.js';
import { getDoctorReviews } from '../controllers/reviewController.js';
import authDoctor from '../middlewares/authDoctor.js';
import validate from '../middlewares/validate.js';
import authLimiter from '../middlewares/authLimiter.js';
import {
    loginSchema,
    appointmentIdSchema,
    changeAvailabilitySchema,
    updateProfileSchema,
} from '../validators/doctorValidators.js';

const doctorRouter = express.Router();

doctorRouter.post("/login", authLimiter, validate(loginSchema), loginDoctor)
doctorRouter.post("/cancel-appointment", authDoctor, validate(appointmentIdSchema), appointmentCancel)
doctorRouter.get("/appointments", authDoctor, appointmentsDoctor)
doctorRouter.get("/list", doctorList)
doctorRouter.post("/change-availability", authDoctor, validate(changeAvailabilitySchema), changeAvailability)
doctorRouter.post("/complete-appointment", authDoctor, validate(appointmentIdSchema), appointmentComplete)
doctorRouter.get("/dashboard", authDoctor, doctorDashboard)
doctorRouter.get("/profile", authDoctor, doctorProfile)
doctorRouter.post("/update-profile", authDoctor, validate(updateProfileSchema), updateDoctorProfile)
doctorRouter.get("/:docId/reviews", getDoctorReviews)

export default doctorRouter;
