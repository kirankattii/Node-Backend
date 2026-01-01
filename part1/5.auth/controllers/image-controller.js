const Image = require("../models/image")
const {uploadToCloudinary}  = require("../helpers/cloudinaryHelper")

const uploadImageController = async(req,res)=>{
    try {

        console.log("req.file",req.file);
        
        // check if the file is missing in the req object
        if(!req.file){
            return res.status(400).json({
                success:false,
                message:"File is required, Pls Upload an image"
            })
        }

        // upload to cloudinary
        const {url,publicId} = await uploadToCloudinary(req.file.path)

        // store the image url and public id along with the uploaded user id
        const newlyUploadedImage = new Image({
            url,
            publicId,
            uploadedBy:req.userInfo.userId
        })
        console.log("newlyUploadedImage",newlyUploadedImage);

        

        await newlyUploadedImage.save()

        res.status(201).json({
            success:true,
            message:"Image Uploaded successfully",
            image:newlyUploadedImage
        })
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success:false,
            message:"Something went wrong"
        })
    }
}

module.exports = {
    uploadImageController
}