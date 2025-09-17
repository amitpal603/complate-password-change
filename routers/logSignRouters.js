const express = require('express')
const  router = express.Router()
const registerUser = require('../controllers/signController')
const loginUser = require('../controllers/logingController')
const changePassword = require('../controllers/changePassController')
const authMiddleware = require('../middleware/auth')

router.post('/register',registerUser)
router.post('/login',loginUser)
router.put('/change-pass',authMiddleware,changePassword)

module.exports = router