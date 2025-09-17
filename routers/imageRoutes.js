const express = require('express')
const router = express.Router()
const authMiddleware = require('../middleware/auth')
const adminAuth = require('../middleware/adminAuth')
const ImageUploadToDataBase = require('../controllers/ImageController')
const imageMiddleware = require('../middleware/imageAuth')
const getImageAll = require('../controllers/getImage')
const getByIdImage = require('../controllers/getByIdImage')
const deleteImage = require('../controllers/DeleteImage')


router.post('/upload',authMiddleware,adminAuth,imageMiddleware.single('image'),ImageUploadToDataBase)
router.get('/get-image',authMiddleware,getImageAll)
router.get('/get-single/:id',getByIdImage)
router.delete('/delete-image/:id',authMiddleware,adminAuth,deleteImage) 

module.exports = router