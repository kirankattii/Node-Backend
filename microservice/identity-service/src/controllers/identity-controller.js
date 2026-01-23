const errorHandler = require("../middlewares/errorHandler")
const RefreshToken = require("../models/RefreshToken")
const User = require("../models/User")
const generateToken = require("../utils/generateToken")
const logger = require("../utils/logger")
const { validateRegistration, validateLogin } = require("../utils/validation")


// user registration
const registerUser = async (req, res) => {
    logger.info("Registration End point Hit")
    try {
        const { error } = validateRegistration(req.body)

        if (error) {
            logger.warn("Validation Error", error.details[0].message)
            return res.status(400).json({
                success: false,
                message: error.details[0].message
            })
        }
        const { email, password, username } = req.body

        let user = await User.findOne({ $or: [{ email }, { username }] })

        if (user) {
            logger.warn("User Already Exist")
            return res.status(400).json({
                success: false,
                message: "User Already Exists"
            })
        }

        user = new User({ username, email, password })

        await user.save()

        logger.info("User Save Successfully", user._id)

        const { accessToken, refershToken } = await generateToken(user)

        res.status(201).json({
            success: true,
            message: "User Registered Successfully",
            accessToken,
            refershToken
        })

    } catch (error) {
        logger.error("Registration Error Occured", error)
        res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
}

// user login
const loginUser = async (req, res) => {
    logger.info(`Login Endpoint Hit`)
    try {
        const { error } = validateLogin(req.body)

        if (error) {
            logger.warn("Validation Error", error.details[0].message)
            return res.status(400).json({
                success: false,
                message: error.details[0].message
            })
        }
        const { email, password } = req.body

        const user = await User.findOne({ email })

        if (!user) {
            logger.warn("Invalid User")
            return res.status(400).json({
                success: false,
                message: "Invalid Credentials"
            })
        }

        // validate the password
        const isValidPassword = await user.comparePassword(password)
        if (!isValidPassword) {
            logger.warn("Invalid Password")
            return res.status(400).json({
                success: false,
                message: "Invalid Credentials"
            })
        }

        const { accessToken, refershToken } = await generateToken(user)
        res.json({
            accessToken,
            refershToken,
            userId: user._id
        })


    } catch (error) {
        logger.error("Login Error Occured", error)
        res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
}

// refersh token
const refershTokenUser = async (req, res) => {
    logger.info(`Refresh token Endpoint Hit`)
    try {
        const { refershToken } = req.body

        if (!refershToken) {
            logger.warn("Refresh Token missing")
            return res.status(400).json({
                success: false,
                message: "Refresh Token missing"
            })
        }

        const storeToken = await RefreshToken.findOne({ token: refershToken })

        if (!storeToken || storeToken.expiresAt < new Date()) {
            logger.warn("Invalid or expired refresh token")
            return res.status(400).json({
                success: false,
                message: "Invalid or expired refresh token"
            })
        }

        const user = await User.findById(storeToken.user)
        if (!user) {
            logger.warn("User Not Found")
            return res.status(400).json({
                success: false,
                message: "User Not Found"
            })
        }

        const { accessToken: newAccessToken, refershToken: newRefreshToken } = await generateToken

        // delete the old refresh token
        await RefreshToken.deleteOne({ _id: storeToken._id })

        res.json({
            accessToken: newAccessToken,
            refreshToken: newRefreshToken
        })

    } catch (error) {
        logger.error("Refresh token Error Occured", error)
        res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }

}


// logout
const logoutUser = async (req, res) => {
    logger.info(`Logout Endpoint Hit`)
    try {
        const { refreshToken } = req.body
        if (!refreshToken) {
            logger.warn("Refresh Token missing")
            return res.status(400).json({
                success: false,
                message: "Refresh Token missing"
            })
        }

        await RefreshToken.deleteOne({ toke: refreshToken })
        logger.info("Refreshe token deleted Logout")
        res.json({
            success: true,
            message: "Logged out Successfully"
        })


    } catch (error) {
        logger.error("Logout Error Occured", error)
        res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }

}


module.exports = { registerUser, loginUser, refershTokenUser, logoutUser }