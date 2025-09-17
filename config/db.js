const mongoose = require('mongoose')
require('dotenv').config()


const connectDB = async() => {
    try {
        mongoose.connect(process.env.MONGODB_URI)
        console.log('connect database successfully 👍');
        
    } catch (error) {
        console.log('connection failed',error.message);
        
    }
}
module.exports = connectDB