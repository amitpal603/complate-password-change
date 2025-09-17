const Image = require('../models/imageSchema')

const getImageAll = async(req,res) => {
    try {
        const getImage = await Image.find({})

        if(!getImage && getImage.length > 0) {
            return res.status(200).json({
                message:'There are not any Images',
                getImage
            })
        }
        return res.status(200).json({
            success:true,
            image:getImage
        })
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Internal server Error'
        })
    }
}
module.exports = getImageAll