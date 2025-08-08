const express = require("express")
const router = express.Router()


const {createCategory,getCategories,updateCategories,deleteCategory} = require("../controller/category.controller")

router
    .route("/")
        .post(createCategory)
                .get(getCategories)

router.route("/:id")
        .patch(updateCategories)
        .delete(deleteCategory)
module.exports =router