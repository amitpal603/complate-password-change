const User = require('../models/EcoSchema')
const bcrypt = require('bcrypt')

const changePassword = async(req,res) => {
    const {oldPassword,newPassword} = req.body
    const id = req.userInfo.userId

    try {
        const user = await User.findById(id)

        if(!user) {
            return res.status(400).json({
                success:false,
                message:`Does not exists id ${id} `
            })
        }

        const isPassword = await bcrypt.compare(oldPassword,user.password)

        if(!isPassword){
            return res.status(400).json({
                success:false,
                message:'wrong your password please try again..'
            })
        }
        const salt = await bcrypt.genSalt(10)
        const hasPassword = await bcrypt.hash(newPassword,salt)

        user.password = hasPassword
        await user.save()

        return res.status(200).json({
            success:true,
            message:"Password was changed successFully.."
        })
    } catch (error) {
         return res.status(500).json({
            success : false,
            message:`Internal server Error ${error.message}`
        })
    }
}

module.exports = changePassword