import mongoose from "mongoose";

const productDetailsSchema = new mongoose.Schema({
    product_name : {
        type : String,
        required : true
    },
    price : {
        type : Number,
        required : true
    },
    description : {
        type : String,
        required : true
    },
    category : {
        type : String,
        required : true
    }
},{timestamps: true});

const ProductDetails = mongoose.model("ProductDetails", productDetailsSchema);

export default ProductDetails;