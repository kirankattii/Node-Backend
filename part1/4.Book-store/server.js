require('dotenv').config()
const express = require('express')
const connectToDb = require("./database/db")
const bookRoutes = require('./routes/book-routes')

const app = express()
const PORT = process.env.PORT || 3000

// Connect to our DB
connectToDb()

// middleware
app.use(express.json())

//routes
app.use("/api/book",bookRoutes)


app.listen(PORT,()=>{
    console.log("Server is running on port",PORT);
    
})