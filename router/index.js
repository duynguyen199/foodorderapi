const categoryRouter = require("./categories.router")
const foodRouter = require("./food.router")

module.exports = (app)=>{
        app.use("/api/categories",categoryRouter),
        app.use("/api/foods",foodRouter)
}