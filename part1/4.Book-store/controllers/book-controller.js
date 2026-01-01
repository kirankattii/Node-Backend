const Book = require('../models/book')

const getAllBooks = async (req, res) => {
    try {
        const getAllBooks = await Book.find({})
        if (getAllBooks.length > 0) {
            res.status(200).json({
                success: true,
                message: "List of book fetched successfully",
                data: getAllBooks
            })
        } else {
            res.status(404).json({
                success: false,
                message: "No Books Found"
            })
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Something went wrong pls try again"
        })
    }
}

const getBookByID = async (req, res) => {
    try {
        const bookId = req.params.id

        const book = await Book.findById(bookId)
        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book with current Id not found"
            })
        }
        res.status(200).json({
            success: true,
            data: book
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Something went wrong pls try again"
        })
    }
}

const addNewBook = async (req, res) => {
    try {
        const newBookFormData = req.body
        const newlyCreatedBook = await Book.create(newBookFormData)
        if (newlyCreatedBook) {
            res.status(201).json({
                success: true,
                message: "Book Added Successfully",
                data: newlyCreatedBook
            })
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Something went wrong pls try again"
        })
    }
}

const updateBook = async (req, res) => {
    try {
        const bookId = req.params.id
        const updatedBookFormData = req.body

        const updatedBook = await Book.findByIdAndUpdate(bookId,updatedBookFormData,{new:true})

        if (!updatedBook) {
            return res.status(404).json({
                success: false,
                message: "Book with current Id not found"
            })
        }
        res.status(200).json({
            success: true,
            data: updatedBook,
            message:"Book updated successfully"
        })
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Something went wrong pls try again"
        })
    }
}


const deleteBook = async (req, res) => {
    try {
        const bookID = req.params.id
        const deleteBook = await Book.findByIdAndDelete(bookID)

        if (!deleteBook) {
            return res.status(404).json({
                success: false,
                message: "Book with current Id not found"
            })
        }
        res.status(200).json({
            success: true,
            data: deleteBook
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Something went wrong pls try again"
        })
    }
}

module.exports = { getAllBooks, getBookByID, addNewBook, updateBook, deleteBook }