import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
    question:String,
    options:[String],
    answer:String
})

export const Question=  mongoose.model('Question',questionSchema)