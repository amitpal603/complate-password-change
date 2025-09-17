const express = require('express')
const router = express.Router()
const authMiddleware = require('../middleware/auth')
const adminAuth = require('../middleware/adminAuth')

router.get('/admin',authMiddleware,adminAuth,(req,res) => {
    return res.status(200).json({
        success:true,
        message:'Admin access this page'
    })
})

module.exports = router