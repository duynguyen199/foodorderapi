const mongoose = require("mongoose");

const orderSchema = mongoose.Schema({
  customer: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  total_money:{
    type:Number,
    required:true
  },
  paymentMethod:{
    type:String,
    enum:["online","On Delivery"],
    default:"On Delivery"
  },
  is_payment:{
    type: Boolean,
    default:false
  },
  status:{
    type:String,
    enum:["pending","confirm","ship","receive"],
    default:"pending"
  },
  cartId:{
    type:mongoose.SchemaTypes.ObjectId,
    ref:"cart"
  }
});

module.exports = mongoose.model("order",orderSchema)