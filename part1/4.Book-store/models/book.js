const mongoose = require("mongoose")

const BookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Book title is required"],
        trim: true,
        maxLength: [100, "Book Title cannot be more then 100 characters"]
    },
    author: {
        type: String,
        required: [true, "Author Name is required"],
        trim: true,
    },
    year: {
        type: Number,
        required: [true, "Publication year is required"],
        trim: true,
        min: [1000, "Year mush be atleast 1000"],
        max: [new Date().getFullYear(), "year cannot be in the future"],
    },
    createdAt: {
        type: Date,
        default: Date.now()
    }
})


module.exports = mongoose.model("Book",BookSchema)