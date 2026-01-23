require('dotenv').config()
const mongoose = require("mongoose")
const logger = require('./utils/logger')
const express = require("express")
const helmet = require("helmet")
const cors = require("cors")
const { RateLimiterRedis } = require("rate-limiter-flexible")
const Redis = require("ioredis")
const { rateLimit } = require("express-rate-limit")
const { RedisStore } = require("rate-limit-redis")
const routes = require('./routes/identity-route')
const errorHandler = require('./middlewares/errorHandler')
const app = express()
const PORT = process.env.PORT

// connect to mongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => logger.info("Connected to mongoDB"))
    .catch(e => logger.error("mongo Connection Error", e))

const redisClient = new Redis(process.env.REDIS_URL)

// middlewares usage
app.use(helmet())
app.use(cors())
app.use(express.json())

app.use((req, res, next) => {
    logger.info(`Received ${req.method} request to ${req.url}`)
    logger.info(`Request body ${req.body}`)
    next()
})

// DDos protection
const rateLimiter = new RateLimiterRedis({
    storeClient: redisClient,
    keyPrefix: "middleware",
    points: 10,
    duration: 1
})


app.use((req, res, next) => {
    rateLimiter.consume(req.ip)
        .then(() => next())
        .catch(() => {
            logger.warn(`Rate limite exceeded for IP : ${req.ip}`)
            res.status(429).json({
                success: false,
                message: "Too Many request"
            })
        })
})

// Ip based rate limiting for the sencitive end points

const sensitativeEndPointsLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 50,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
        logger.warn(`Sencitive endpoint rate limited excided for IP ${req.ip}`)
        res.status(429).json({
            success: false,
            message: "Too Many request"
        })
    },
    store: new RedisStore({
        sendCommand: (...args) => redisClient.call(...args)
    })
})

// apply the sencitive end point limiter to routes
app.use('/api/auth/register', sensitativeEndPointsLimiter)

//routes
app.use('/api/auth', routes)


// error handler
app.use(errorHandler)

app.listen(PORT, () => {
    logger.info(`Identity server running on post ${PORT}`)
})

// unhandled promis rejection handler

process.on("unhandledRejection", (reason, promise) => {
    logger.error("unhandled Rejection at", promise, "reason:", reason)
})