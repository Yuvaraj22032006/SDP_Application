import mongoose from "mongoose";

const oxygenSchema = new mongoose.Schema({
    city_name : {
        type : String,
        required : true
    },
    hospital_name : {
        type : String,
        required : true
    },
    oxygen_content : {
        type : Number,
        required : true
    },
    contact_number : {
        type : String,
        required : true
    }
},{timestamps: true});

const oxygenModel = mongoose.model("OxygenDetails", oxygenSchema);

export default oxygenModel;