const Image = require('../models/imageSchema')

const getByIdImage = async(req,res) => {
        const {id} = req.params

        try {
            const singleImage = await Image.findById(id)
            if(!singleImage){
                return res.status(400).json({
                    success:false,
                    message:'wrong id'
                })
            }

            return res.status(200).json({
                success:true,
                image:singleImage
            })
        } catch (error) {
            return res.status(500).json({
            success:false,
            message:'Internal server Error'
        })
        }
}

module.exports = getByIdImage