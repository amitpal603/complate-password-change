const superAuthMiddleware = (req,res,next) => {
    const {role} = req.userInfo

    if(role !== "superAdmin"){
        return res.status(400).json({
            success:false,
            message:'Access denied  super Admin rights require'
        })
    }
    next()
}