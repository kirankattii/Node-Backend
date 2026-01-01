
const Product = require("../models/Product")


const insertSampleProducts = async (req, res) => {
    try {
        const sampleProducts = [
            {
                "name": "Wireless Mouse",
                "category": "Electronics",
                "price": 799,
                "inStock": true,
                "tags": ["wireless", "mouse", "accessories"]
            },
            {
                "name": "Mechanical Keyboard",
                "category": "Electronics",
                "price": 3499,
                "inStock": true,
                "tags": ["keyboard", "mechanical", "gaming"]
            },
            {
                "name": "Running Shoes",
                "category": "Footwear",
                "price": 2499,
                "inStock": false,
                "tags": ["sports", "running", "shoes"]
            },
            {
                "name": "Cotton T-Shirt",
                "category": "Clothing",
                "price": 599,
                "inStock": true,
                "tags": ["tshirt", "cotton", "casual"]
            },
            {
                "name": "Smart Watch",
                "category": "Electronics",
                "price": 4999,
                "inStock": true,
                "tags": ["watch", "smart", "fitness"]
            },
            {
                "name": "Office Chair",
                "category": "Furniture",
                "price": 8999,
                "inStock": true,
                "tags": ["chair", "office", "ergonomic"]
            },
            {
                "name": "Bluetooth Speaker",
                "category": "Electronics",
                "price": 1999,
                "inStock": false,
                "tags": ["speaker", "bluetooth", "audio"]
            },
            {
                "name": "Backpack",
                "category": "Accessories",
                "price": 1299,
                "inStock": true,
                "tags": ["bag", "travel", "backpack"]
            },
            {
                "name": "Coffee Mug",
                "category": "Kitchen",
                "price": 299,
                "inStock": true,
                "tags": ["mug", "coffee", "kitchenware"]
            },
            {
                "name": "Notebook",
                "category": "Stationery",
                "price": 149,
                "inStock": true,
                "tags": ["notebook", "writing", "office"]
            }
        ]

        const result = await Product.insertMany(sampleProducts)

        res.status(201).json({
            success: true,
            data: `Inserted ${result.length} Sample Products`
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Some error occured"
        })
    }
}

const getProductAnalysis = async (req, res) => {
    try {
        const result = await Product.aggregate([
            {
                $match: {
                    category: "Electronics"
                }
            },
            {
                $group: {
                    _id: null,
                    totalRevenue: {
                        $sum: "$price"
                    },
                    avgPrice: {
                        $avg: "$price"
                    },
                    maxProductPrice: {
                        $max: "$price"
                    },
                    minProductPrice: {
                        $min: "$price"
                    }
                }
            },
            {
                $project: {
                    _id: 0,
                    totalRevenue: 1,
                    avgPrice: 1,
                    maxProductPrice: 1,
                    minProductPrice: 1,
                    priceRange: {
                        $subtract: ["$maxProductPrice", "$minProductPrice"]
                    }
                }
            }
        ])

        res.status(200).json({
            success: true,
            data: result
        })


    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Some error occured"
        })
    }
}

const getProductStats = async (req, res) => {
    try {
        const result = await Product.aggregate([
            // stage 1
            {
                $match: {
                    inStock: true,
                    price: {
                        $gte: 500
                    }
                }
            },
            // stage:2  group documents
            {
                $group: {
                    _id: "$category",
                    avgPrice: {
                        $avg: "$price"
                    },
                    count: {
                        $sum: 1
                    }
                }
            }
        ])
        res.status(200).json({
            success: true,
            data: result
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Some error occured"
        })
    }
}

module.exports = { insertSampleProducts, getProductStats, getProductAnalysis }