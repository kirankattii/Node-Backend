const express = require("express")
const { registerUser, loginUser, refershTokenUser, logoutUser } = require("../controllers/identity-controller")

const router = express.Router()


router.post("/register", registerUser)
router.post("/login", loginUser)
router.post("/refresh-token", refershTokenUser)
router.post("/logout", logoutUser)

module.exports = router