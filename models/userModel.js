import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
    },
    role:{
        type:String,
        enum:['admin','staff'],
        default:'staff'
    }
})
const userModel = mongoose.model('User',userSchema)
export default userModel