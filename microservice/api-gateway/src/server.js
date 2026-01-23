require('dotenv').config()
const express = require("express")
const cors = require('cors')
const Redis = require("ioredis")
const helmet = require("helmet")
const { rateLimit } = require("express-rate-limit")
const { RedisStore } = require("rate-limit-redis")
const logger = require('./utils/logger')
const proxy = require("express-http-proxy")
const errorHandler = require('./middleware/errorHandler')
const { validateToken } = require('./middleware/authMiddleware')

const app = express()
const PORT = process.env.PORT

const redisClient = new Redis(process.env.REDIS_URL)

app.use(helmet())
app.use(cors())
app.use(express.json())

// rate limiter
const rateLimitOptions = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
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


app.use(rateLimitOptions)


app.use((req, res, next) => {
    logger.info(`Received ${req.method} request to ${req.url}`)
    logger.info(`Request body ${JSON.stringify(req.body)}`)
    next()
})

const proxyOptions = {
    proxyReqPathResolver: (req) => {
        return req.originalUrl.replace(/^\/v1/, "/api")
    },
    proxyErrorHandler: (err, res, next) => {
        logger.error(`Proxy Error: ${err.message}`)
        res.status(500).json({
            message: "Internal server error",
            error: err.message
        })
    }
}


// setting up proxy for our identity service

app.use('/v1/auth', proxy(process.env.IDENTITY_SERVICE_URL, {
    ...proxyOptions,
    proxyReqOptDecorator: (proxyReqOpts, srcReq) => {
        proxyReqOpts.headers["Content-Type"] = "application/json"
        return proxyReqOpts
    },
    userResDecorator: (proxyRes, proxyResData, userReq, userRes) => {
        logger.info(`Responce received from Identity Service: ${proxyRes.statusCode}`)
        return proxyResData
    }
}))


// setting up proxy for our POST service
app.use('/v1/post', validateToken, proxy(process.env.POST_SERVICE_URL, {
    ...proxyOptions,
    proxyReqOptDecorator: (proxyReqOpts, srcReq) => {
        proxyReqOpts.headers["Content-Type"] = "application/json"
        proxyReqOpts.headers["x-user-id"] = srcReq.user.userId

        return proxyReqOpts;

    },
    userResDecorator: (proxyRes, proxyResData, userReq, userRes) => {
        logger.info(`Responce received from post Service: ${proxyRes.statusCode}`)
        return proxyResData
    }
}))

// setting up proxy for our MEDIA service
app.use('/v1/media', validateToken, proxy(process.env.MEDIA_SERVICE_URL, {
    ...proxyOptions,
    proxyReqOptDecorator: (proxyReqOpts, srcReq) => {
        proxyReqOpts.headers["x-user-id"] = srcReq.user.userId

        if (!srcReq.headers["content-type"].startsWith("multipart/form-data")) {
            proxyReqOpts.headers["Content-Type"] = "application/json"
        }

        return proxyReqOpts;

    },
    userResDecorator: (proxyRes, proxyResData, userReq, userRes) => {
        logger.info(`Responce received from post Service: ${proxyRes.statusCode}`)
        return proxyResData
    },
    parseReqBody: false
}))

app.use(errorHandler)

app.listen(PORT, () => {
    logger.info(`API Gateway is running on port ${PORT}`)
    logger.info(`Identity Server is running on port ${process.env.IDENTITY_SERVICE_URL}`)
    logger.info(`POST Server is running on port ${process.env.POST_SERVICE_URL}`)
    logger.info(`MEDIA Server is running on port ${process.env.MEDIA_SERVICE_URL}`)
    logger.info(`Redis Url ${process.env.REDIS_URL}`)
})