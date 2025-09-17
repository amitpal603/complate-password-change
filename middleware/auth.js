const jwt = require('jsonwebtoken')
require('dotenv').config()

const authMiddleware = (req,res,next) => {
    const authToken = req?.headers["authorization"]
    
    if(!authToken){
        return res.status(401).json({
            success:false,
            message:'Please provide authorization token or unauthorized'
        })
    }

    const token = authToken && authToken.split(" ")[1]
    if(!token) {
        return res.status(400).json({
            success:false,
            message:"token missing please token provide"
        })
    }

   try {
     const decode = jwt.verify(token,process.env.JWT_PRIVATE_KEY)
    console.log(decode);
    req.userInfo = decode
    next()
   } catch (error) {
    return res.status(400).json({
        success:false,
        error: error
    })
   }
    
}

module.exports = authMiddleware