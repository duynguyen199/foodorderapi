const foodModel = require('../models/food.models');

module.exports = {
    createFood: async (req,res)=>{
        const body = req.body;
        const newFood = foodModel.create(body);
        return res.status(201).json(newFood);
    },
    getFood: async (req,res)=>{
        const category_id = req.query.category_id;
        const body_query = {}
        if(category_id){
            body_query.category_id= category_id
        }
        const foods = await foodModel.find(body_query);
        return res.status(200).json(foods);
    },
    updateFood: async (req,res)=>{
        const foodId = req.params.id;
        const body = req.body;
        const foodUpdate = await(foodModel.findByIdAndUpdate(foodId,body,{new:true}))

        return res.status(200).json(foodUpdate);
    },
    deleteFood:async(req,res)=>{
        const foodId = req.params.id;
        const deleted = await foodModel.findByIdAndDelete(foodId);
        return res.status(200).json(deleted);
    }
    
}