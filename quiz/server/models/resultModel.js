import mongoose from "mongoose";

const resultSchema = new mongoose.Schema({
    username:String,
    score:Number,
    createdAt:{type:Date,default:Date.now}
})

export const Result = mongoose.model('Result',resultSchema)