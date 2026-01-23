// MONGODB_URI
// JWT_SECRET
// NODE_ENV
// REDIS_URL

require("dotenv").config()
const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const Redis = require("ioredis")
const helmet = require("helmet")
const postRoutes = require("./routes/post-routes")
const errorHandler = require("./middleware/errorHandler")
const logger = require("./utils/logger")


const PORT = process.env.PORT
const app = express()

// connect to mongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => logger.info("Connected to mongoDB"))
    .catch(e => logger.error("mongo Connection Error", e))

const redisClient = new Redis(process.env.REDIS_URL)

// middlewared

// middlewares usage
app.use(helmet())
app.use(cors())
app.use(express.json())

app.use((req, res, next) => {
    logger.info(`Received ${req.method} request to ${req.url}`)
    logger.info(`Request body ${req.body}`)
    next()
})

// routes -> pass the redis Client to routes
app.use('/api/post', (req, res, next) => {
    req.redisClient = redisClient
    next()
}, postRoutes)


app.use(errorHandler)


app.listen(PORT, () => {
    logger.info(`Post server running on post ${PORT}`)
})

// unhandled promis rejection handler

process.on("unhandledRejection", (reason, promise) => {
    logger.error("unhandled Rejection at", promise, "reason:", reason)
})