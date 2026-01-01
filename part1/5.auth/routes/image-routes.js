const express = require("express")
const authMiddleware = require('../middlewares/auth-middleware')
const adminMiddleware = require("../middlewares/admin-middleware") 
const uploadMiddleware = require("../middlewares/upload-middleware")
const {uploadImageController} = require('../controllers/image-controller')

const router = express.Router()

// upload the image
router.post(
    "/upload",
    (req, res, next) => {
      console.log("Content-Type:", req.headers["content-type"])
      next()
    },
    authMiddleware,
    adminMiddleware,
    uploadMiddleware.single("image"),
    uploadImageController
  )
  
// to get the all images

module.exports = router