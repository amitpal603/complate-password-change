const express = require('express')
require('dotenv').config()
const connectDB = require('./config/db')
const logSignRouters = require('./routers/logSignRouters')
const imageRoutes = require('./routers/imageRoutes')

const app = express()
app.use(express.json())
app.use('/user',logSignRouters)
app.use('/image',imageRoutes)

connectDB()

app.get('/',(req,res) => {
    return res.status(200).json({
        success:true,
        message:'Home page will be running'
    })
})

const PORT = process.env.PORT || 4000

app.listen(PORT,() => {
    console.log(`server listen on http://localhost:${PORT}`);
    
})