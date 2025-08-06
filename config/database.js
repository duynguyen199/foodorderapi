const mongoose = require("mongoose")
async function connectToDb(params) {
    try {
        await mongoose.connect("mongodb://localhost:27017/food-order")
        console.log("Success")
    } catch (error) {   
        console.log(error)
    }
}
module.exports= connectToDb