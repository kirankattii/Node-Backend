const express = require('express')
const { createAuthor, createBook, getBookWithAuthor, getAllBookWithAuthor } = require("../controllers/book-controller")


const router = express()

router.post('/author', createAuthor)
router.post('/book', createBook)
router.get('/book/:id', getBookWithAuthor)
router.get('/book', getAllBookWithAuthor)


module.exports = router