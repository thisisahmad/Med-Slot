import express from 'express'
import { addDoctor, adminDashboard, allDoctors, appointmentCancel, appointmentComplete, appointmentsAdmin, loginAdmin } from '../controllers/adminController.js'
import upload from '../middlewares/multer.js'
import authAdmin from '../middlewares/authAdmin.js';
import validate from '../middlewares/validate.js';
import authLimiter from '../middlewares/authLimiter.js';
import { changeAvailability } from '../controllers/doctorController.js';
import {
    loginSchema,
    addDoctorSchema,
    appointmentIdSchema,
    changeAvailabilitySchema,
} from '../validators/adminValidators.js';

const adminRouter = express.Router();

adminRouter.post("/login", authLimiter, validate(loginSchema), loginAdmin)
adminRouter.post("/add-doctor", authAdmin, upload.single('image'), validate(addDoctorSchema), addDoctor)
adminRouter.get("/all-doctors", authAdmin, allDoctors)
adminRouter.post("/change-availability", authAdmin, validate(changeAvailabilitySchema), changeAvailability)
adminRouter.get("/appointments", authAdmin, appointmentsAdmin)
adminRouter.post("/cancel-appointment", authAdmin, validate(appointmentIdSchema), appointmentCancel)
adminRouter.post("/complete-appointment", authAdmin, validate(appointmentIdSchema), appointmentComplete)
adminRouter.get("/dashboard", authAdmin, adminDashboard)

export default adminRouter;
