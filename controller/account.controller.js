const accountModel = require("../models/account.models")

module.exports={
    register:async(req,res)=>{
        const body = req.body;
        const newAccount = await accountModel.create(body);
        return res.status(201).json(newAccount,{message:"Register successfully"});
    },
    login: async(req,res)=>{
        const body = req.body;
        const account = await accountModel.findOne(body);
        if (!account){
            return res.status(400).json({message:"Login failed"})   
        }
        return res.status(200).json(account,{message:"Login successfully"});
    }
}