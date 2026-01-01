require('dotenv').config()
const express = require("express")
const connectDB = require("./database/db")
const authRoutes = require("./routes/user-route")
const homeRoutes = require("./routes/home-route")
const adminRoutes = require('./routes/admin-route')
const uploadImage = require('./routes/image-routes')

const app = express()

// middlewares
app.use(express.json())

// Database
connectDB()

// routes
app.use("/api/auth",authRoutes)
app.use('/api/home',homeRoutes)
app.use('/api/admin',adminRoutes)
app.use('/api/image',uploadImage)


const port = process.env.PORT

app.listen(port, () => {
    console.log("Server is running on port", port);
})