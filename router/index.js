const categoryRouter = require("./categories.router")


module.exports = (app)=>{
        app.use("/api/categories",categoryRouter)
}