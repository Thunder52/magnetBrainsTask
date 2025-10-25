import mongoose from "mongoose";

const orderSchema=new mongoose.Schema({
    email:{type:String,required:true},
    purchaseItem:[{name:String,price:Number,quantity:Number}],
    status:String,
    transactionId:Number,
});

const Order=mongoose.model('Order',orderSchema);
export default Order;