const User = require("../models/user")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
// register controller
const registerUser = async (req, res) => {
    try {
        // extract user info from req body
        const { username, email, password, role } = req.body

        // if user already exist in the DB
        const checkUser = await User.findOne({ $or: [{ username }, { email }] })
        if (checkUser) {
            return res.status(400).json({
                success: false,
                message: "User already exist"
            })
        }

        // hash the user password
        const salt = await bcrypt.genSalt(10)

        const hashedPassword = await bcrypt.hash(password, salt)

        // create a new user and save in a DB
        const newUser = new User({
            username, email, password: hashedPassword, role: role || "user"
        })

        await newUser.save()

        if (newUser) {
            res.status(201).json({
                success: true,
                message: "User Registered successfully"
            })
        } else {
            res.status(400).json({
                success: false,
                message: "Unable to register user Pls try again"
            })
        }

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }
}




// login controller
const loginUser = async (req, res) => {
    try {
        const { username, password } = req.body

        // find the if the curr user is exist in the db or not
        const user = await User.findOne({ username })
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User Does Not Exist"
            })
        }

        // if the password is correct or not
        const ifpasswordMatch = await bcrypt.compare(password, user.password)

        if (!ifpasswordMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid Password"
            })
        }

        // Create token
        const accessToken = jwt.sign({
            userId: user._id,
            username: user.username,
            role: user.role
        }, process.env.JWT_SECRET_KEY, {
            expiresIn: "15m"
        })

        res.status(200).json({
            success: true,
            message: "Logged In Successfully",
            accessToken
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }
}

const changePassword = async (req, res) => {
    try {
        const userId = req.userInfo.userId

        console.log("userId",userId);
        

        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "Need to login to change the password"
            })
        }

        // extract old and new password

        const { oldPassword, newPassword } = req.body;

        // find the current logged user
        const user = await User.findById(userId)

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User Not found"
            })
        }

        // check the old password is correct
        const isPasswordMatch = await bcrypt.compare(oldPassword, user.password)
        if (!isPasswordMatch) {
            return res.status(400).json({
                success: false,
                message: "Old pwd is not correct pls try again"
            })
        }

        //  hash the new password
        const salt = await bcrypt.genSalt(10)
        const newhashPassword = await bcrypt.hash(newPassword, salt)

        // update the user password
        user.password = newhashPassword
        await user.save()

        res.status(200).json({
            success: true,
            message: "Password changed Successfully"
        })


    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }
}

module.exports = { registerUser, loginUser, changePassword }