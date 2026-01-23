const Media = require("../models/Media")
const { uploadMediaToCloudinary } = require("../utils/cloudinary")
const logger = require("../utils/logger")




const uploadMedia = async (req, res) => {
    logger.info("Starting Media upload")
    try {
        if (!req.file) {
            logger.error("No file found pls add a file and try again")
            return res.status(400).json({
                success: false,
                message: "No file found pls add a file and try again"
            })
        }

        const { originalname, mimetype, buffer } = req.file
        const userId = req.user.userId

        logger.info(`File Details name=${originalname}, type=${mimetype}`)

        logger.info("Uploading to cloudinary starting...")

        const cloudinaryUploadResult = await uploadMediaToCloudinary(req.file)
        logger.info(`Cloudinary Upload Successfully Public Id: - ${cloudinaryUploadResult.public_id}`)

        const newlyCreatedMedia = new Media({
            publicId: cloudinaryUploadResult.public_id,
            originalName:originalname,
            mimeType:mimetype,
            url: cloudinaryUploadResult.secure_url,
            userId
        })

        await newlyCreatedMedia.save()

        res.status(201).json({
            success: true,
            mediaId: newlyCreatedMedia._id,
            url: newlyCreatedMedia.url,
            message: "Media Upload is successfull"
        })

    } catch (error) {
        logger.error("Error uploading media", error)
        res.status(500).json({
            success: false,
            message: "Error uploading media"
        })
    }
}


module.exports = { uploadMedia }