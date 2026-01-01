const express = require("express")
const { asyncHandler, APIError } = require("../middleware/errorHandler")


const router = express.Router()


const item = [
    {
        id: 1,
        name: "Item 1"
    },
    {
        id: 2,
        name: "Item 2"
    },
    {
        id: 3,
        name: "Item 3"
    },
    {
        id: 4,
        name: "Item 4"
    },
    {
        id: 5,
        name: "Item 5"
    }
]

router.get("/items", asyncHandler(async (req, res) => {
    res.json(item)
}))


router.post('/items', asyncHandler(async (req, res) => {
    if (!req.body || !req.body.name) {
        throw new APIError("item name is required", 400)
    }


    const newItem = {
        id: item.length + 1,
        name: req.body.name
    }

    item.push(newItem)
    res.status(201).json(newItem)


}))



module.exports = router