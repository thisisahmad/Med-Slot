import reviewModel from '../models/reviewModel.js'

export const getReviewStatsByDoctor = async () => {
    const stats = await reviewModel.aggregate([
        {
            $group: {
                _id: '$docId',
                averageRating: { $avg: '$rating' },
                reviewCount: { $sum: 1 },
            },
        },
    ])

    return Object.fromEntries(
        stats.map((s) => [
            s._id,
            {
                averageRating: Math.round(s.averageRating * 10) / 10,
                reviewCount: s.reviewCount,
            },
        ])
    )
}

export const attachReviewStats = (doctor, statsMap) => {
    const stats = statsMap[doctor._id.toString()] || { averageRating: 0, reviewCount: 0 }
    return {
        ...doctor.toObject?.() ?? doctor,
        averageRating: stats.averageRating,
        reviewCount: stats.reviewCount,
    }
}
