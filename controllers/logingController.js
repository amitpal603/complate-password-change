const User = require('../models/EcoSchema')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

const loginUser = async(req,res) => {
    const {email,password} = req.body

    try {
        const user = await User.findOne({email})

        if(!user){
            return res.status(404).json({
                success:false,
                message:'Do not exist user this email'
            })
        }

        const isPassword = await bcrypt.compare(password,user.password)

        if(!isPassword) {
            return res.status(400).json({
                success:false,
                message:'Invalid Email or Password'
            })
        }
        const payload = {
            userId : user._id,
            role : user.role
        }
        const accessToken = jwt.sign(payload,process.env.JWT_PRIVATE_KEY,{expiresIn:'1d'})

        res.cookie(accessToken)

        return res.status(200).json({
            success:true,
            message:'login successFully ..',
            accessToken
        })
    } catch (error) {
         return res.status(500).json({
            success : false,
            message:`Internal server Error ${error.message}`
        })
    }
}

module.exports  = loginUser