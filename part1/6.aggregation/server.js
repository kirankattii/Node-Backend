require('dotenv').config()
const express = require("express")
const connectDb = require('./db/mongodb')
const productRoutes = require('./routes/product-routes')
const bookRoutes = require('./routes/book-routes')

const app = express()

connectDb

app.use(express.json())

app.use('/products',productRoutes)
app.use('/reference',bookRoutes)

const port = process.env.PORT || 3000

app.listen(port, () => {
    console.log("server is running on port", port);
})

// connect DB
