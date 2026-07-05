import rateLimit from 'express-rate-limit'

const aiChatLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
        res.status(429).json({
            success: false,
            message: 'Too many chat requests, please try again later',
        })
    },
})

export default aiChatLimiter
