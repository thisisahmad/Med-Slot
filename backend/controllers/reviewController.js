import reviewModel from '../models/reviewModel.js'
import appointmentModel from '../models/appointmentModel.js'
import userModel from '../models/userModel.js'
import asyncHandler from '../utils/asyncHandler.js'
import AppError from '../utils/AppError.js'

const addReview = asyncHandler(async (req, res) => {
    const { userId, appointmentId, rating, comment } = req.body

    const appointment = await appointmentModel.findById(appointmentId)

    if (!appointment || appointment.userId !== userId) {
        throw new AppError('Unauthorized action', 200)
    }

    if (!appointment.isCompleted) {
        throw new AppError('You can only review completed appointments', 200)
    }

    if (appointment.cancelled) {
        throw new AppError('Cannot review a cancelled appointment', 200)
    }

    const existing = await reviewModel.findOne({ appointmentId })
    if (existing) {
        throw new AppError('You have already reviewed this appointment', 200)
    }

    const review = new reviewModel({
        userId,
        docId: appointment.docId,
        appointmentId,
        rating,
        comment: comment || '',
        date: Date.now(),
    })

    await review.save()

    res.json({ success: true, message: 'Review submitted' })
})

const getDoctorReviews = asyncHandler(async (req, res) => {
    const { docId } = req.params

    const reviews = await reviewModel
        .find({ docId })
        .sort({ date: -1 })
        .limit(50)

    const userIds = [...new Set(reviews.map((r) => r.userId))]
    const users = await userModel.find({ _id: { $in: userIds } }).select('name image')
    const userMap = Object.fromEntries(users.map((u) => [u._id.toString(), u]))

    const formatted = reviews.map((r) => ({
        _id: r._id,
        rating: r.rating,
        comment: r.comment,
        date: r.date,
        userName: userMap[r.userId]?.name || 'Patient',
        userImage: userMap[r.userId]?.image || '',
    }))

    const stats = await reviewModel.aggregate([
        { $match: { docId } },
        {
            $group: {
                _id: null,
                averageRating: { $avg: '$rating' },
                reviewCount: { $sum: 1 },
            },
        },
    ])

    const averageRating = stats[0]
        ? Math.round(stats[0].averageRating * 10) / 10
        : 0
    const reviewCount = stats[0]?.reviewCount || 0

    res.json({ success: true, reviews: formatted, averageRating, reviewCount })
})

export { addReview, getDoctorReviews }
