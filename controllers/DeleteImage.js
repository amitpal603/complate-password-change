const Image = require('../models/imageSchema')
const cloudinary = require('../config/cloudinary')

const deleteImage = async(req,res) => {
        const {id} = req.params
        const {userId} = req.userInfo

        try {
            const image = await Image.findById(id)

            if(!image) {
                return res.status(404).json({
                    success:false,
                    message:'Image not found this '
                })
            }

            if(image.uploadedBy.toString() !== userId){
                return res.status(400).json({
                    success:false,
                    message:'miss match you id'
                })
            }

            await cloudinary.uploader.destroy(image.publicId)

            await Image.findByIdAndDelete(id)

            return res.status(200).json({
                success:true,
                message:'Image deleted successfully'
            })
        } catch (error) {
             return res.status(500).json({
            success:false,
            message:'Internal server Error'
        })
        }
}

module.exports = deleteImage