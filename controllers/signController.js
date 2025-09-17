const User = require('../models/EcoSchema')
const bcrypt = require('bcrypt')

const registerUser = async(req,res) => {
    const {username,email,password,role} = req.body
    try {
        const existingUser = await User.findOne({email})

        if(existingUser) {
            return res.status(400).json({
                success:false,
                message:'user already exist this email so please try again new email..'
            })
        }
        const salt = await bcrypt.genSalt(10)
        const hashPassword = await bcrypt.hash(password,salt)

        const newUser = new User(
            {username,
                email,
                password:hashPassword,
                role: role || 'user'
            })

            await newUser.save()

            return res.status(200).json({
                success:true,
                message:'Register successFully..👌'
            })
    } catch (error) {
        return res.status(500).json({
            success : false,
            message:`Internal server Error ${error.message}`
        })
    }
}

module.exports = registerUser