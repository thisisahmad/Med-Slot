import AppError from '../utils/AppError.js'

const errorHandler = (err, req, res, next) => {
    console.error(err)

    if (err instanceof AppError) {
        return res.status(err.statusCode).json({ success: false, message: err.message })
    }

    if (err.name === 'MongoServerError' && err.code === 11000) {
        return res.status(200).json({ success: false, message: err.message })
    }

    res.status(500).json({ success: false, message: 'Something went wrong' })
}

export default errorHandler
