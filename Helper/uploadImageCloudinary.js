const cloudinary = require('../config/cloudinary')


const uploadImageToCloudinary = async(file) => {
   try {
     const result = await cloudinary.uploader.upload(file)

     return {
        url : result.secure_url,
        publicId : result.public_id
     }
   } catch (error) {
     console.log('Error while uploading to cloudinary',error);
    throw new Error('Error while uploading to cloudinary')
   }

}
module.exports = uploadImageToCloudinary