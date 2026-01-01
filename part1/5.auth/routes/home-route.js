const express = require('express')
const {route} = require('./user-route')
const authMiddleware = require('../middlewares/auth-middleware')
const { removeListener } = require('../models/user')

const router = express.Router()

router.get('/welcome',authMiddleware,(req,res)=>{
    const {username,userId,role} = req.userInfo
    res.json({
        message:"Welcome to the home page",
        user:{
            _id:userId,
            username,
            role
        }
    })
})

module.exports = router