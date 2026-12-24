import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type:String,
        required: true,
        unique:true
    },
    password: {
        type:String,
        required:true,
        unique:false
    },
    age:{
        type:Number,
        required:true
    }
},{timestamps:true})

const User = mongoose.model("users",userSchema)

export default User