const express = require("express")

const app = express()

// middleware

app.use(express.json())

let books = [
    {
        id: 1,
        title: "Book 1"
    },
    {
        id: 2,
        title: "Book 2"
    }
]

// Main into route

app.get('/', (req, res) => {
    res.json({
        message: "Welcome to our book store api"
    })
})

// get all books
app.get('/get', (req, res) => {
    res.json(books)
})


// get by id
app.get("/get/:id", (req, res) => {
    const book = books.find(item => item.id === Number(req.params.id))
    if (book) {
        res.status(200).json(book)

    } else {
        res.status(404).json({
            message: "Book Not found pls try with a different id"
        })
    }
})

// add a new book
app.post("/add", (req, res) => {
    const newBook = {
        id: Math.floor(Math.random()*1000),
        title: `Books ${Math.floor(Math.random()*1000)}`
    }
    books.push(newBook)
    res.status(200).json({
        data: newBook,
        message: "New book added successfully"
    })
})


// update the book
app.put('/update/:id', (req, res) => {
    const findCurrBook = books.find(book => book.id === Number(req.params.id))
    if (findCurrBook) {
        findCurrBook.title = req.body.title || findCurrBook.title
        res.status(200).json({
            message: `Book ${req.params.id} updated the successfully`,
            data: findCurrBook
        })
    }else{
        res.status(404).json({
            message:"Book not found"
        })
    }
})


app.delete("/delete/:id",(req,res)=>{
    const findIndexOfCurrbook = books.findIndex(item=>item.id===Number(req.params.id))
    if(findIndexOfCurrbook !== -1){
        const deletedBook = books.splice(findIndexOfCurrbook,1)
        res.status(200).json({
            message:"Book Deleted successfully",
            data:deletedBook[0]
        })
    }else{
          res.status(404).json({
            message:"Book not found"
        })
    }
})



const port = 3000

app.listen(port, () => {
    console.log("server is running on port ", port);

})