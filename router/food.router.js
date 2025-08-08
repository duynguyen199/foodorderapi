const express = require('express');
const router = express.Router();
const{createFood,getFood, updateFood,deleteFood}= require('../controller/food.controller');

router.route("/").post(createFood).get(getFood)
router.route("/:id").put(updateFood).delete(deleteFood)



module.exports = router;