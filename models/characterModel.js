import mongoose from "mongoose";

const characterSchema = new mongoose.Schema({
    game_name : {
        type : String,
        required : true
    },
    character_name : {
        type : String,
        required : true
    },
    character_class : {
        type : String,
        required : true
    },
    level : {
        type : Number,
        required : true
    }
},{timestamps: true});

const characterModel = mongoose.model("CharacterDetails", characterSchema);

export default characterModel;