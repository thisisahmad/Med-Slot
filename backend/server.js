import express from 'express'

import cors from 'cors'

import helmet from 'helmet'

import dotenv from 'dotenv'

import path from 'path'

import { fileURLToPath } from 'url'



const __dirname = path.dirname(fileURLToPath(import.meta.url))

dotenv.config({ path: path.resolve(__dirname, '../.env') })

import connectDB from './config/mongodb.js'

import connectCloudinary from './config/cloudinary.js'

import mongoose from 'mongoose'

import adminRouter from './routes/adminRoute.js'

import doctorRouter from './routes/doctorRoute.js'

import userRouter from './routes/userRoute.js'

import aiRouter from './routes/aiRoute.js'

import errorHandler from './middlewares/errorHandler.js'



// app config

const app = express()

const port = process.env.PORT || 4000



// Connect to database (CALL THE FUNCTION)

connectDB()

connectCloudinary()



// middlewares

app.use(helmet())

app.use(express.json())

app.use(cors())



// api endpoints

app.use('/api/admin', adminRouter)

app.use('/api/doctor', doctorRouter)

app.use("/api/user", userRouter)
app.use('/api/ai', aiRouter)





app.get("/", (req, res) => {

  res.send("API Working")

});



app.get('/test-db', (req, res) => {

  const state = mongoose.connection.readyState;

  // 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting

  if (state === 1) {

    res.send('Database is connected');

  } else {

    res.status(500).send('Database is NOT connected');

  }

});



app.use(errorHandler)



app.listen(port, () => console.log(`Server started on PORT:${port}`))


