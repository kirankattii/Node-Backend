require('dotenv').config()

const express = require("express")
const { configureCors } = require("./config/corsConfig")
const { requestLogger, addTimeStamps } = require('./middleware/customMiddleware')
const { globalErrorHandler } = require('./middleware/errorHandler')
const { urlVersioning } = require('./middleware/apiVersioning')
const { createBasicRateLimiter } = require('./middleware/rateLimiting')
const itemRoutes = require('./routes/item-routes')
const app = express()
const port = process.env.PORT

app.use(requestLogger)
app.use(addTimeStamps)

app.use(configureCors())
app.use(createBasicRateLimiter(2, 15 * 60 * 1000)) // 100 req per 15 min
app.use(express.json())

app.use( urlVersioning("v1"))
app.use('/api/v1',itemRoutes)



app.use(globalErrorHandler)


app.listen(port, () => {
    console.log("Server is running on port", port);
})