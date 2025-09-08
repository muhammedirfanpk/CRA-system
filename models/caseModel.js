import mongoose from "mongoose";

const caseSchema = mongoose.Schema({
    customer:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Customer",
        required:true,
    },
    assignedTo:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true,
    },
    priority:{
        type:String,
        enum:['low','medium','high'],
        default:'medium'
    }
})

const caseModel = mongoose.model('case',caseSchema)
export default caseModel