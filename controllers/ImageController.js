const Image = require('../models/imageSchema')
const uploadImageToCloudinary = require('../Helper/uploadImageCloudinary')

const ImageUploadToDataBase = async(req,res) => {
    try {
         if(!req.file){
        return res.status(400).json({
            success:false,
            message:'File required so Image file upload'
        })
    }

    const {url,publicId} = await uploadImageToCloudinary(req.file.path)

    const upload = new Image(
        {
            url,
            publicId,
            uploadedBy: req.userInfo.userId
        }
    )
    await upload.save()

    return res.status(201).json({
        success:true,
        message:'Image upload successFully..',
        image:upload
    })
    } catch (error) {
        return  res.status(500).json({
            success:false,
            message:'Internal Server Error'
        })
    }
}

module.exports = ImageUploadToDataBase