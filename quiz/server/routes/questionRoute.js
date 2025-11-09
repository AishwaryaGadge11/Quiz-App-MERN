import express from "express";
import { Question } from "../models/questionModel.js";

const router = express.Router();

router.get('/',async(req,res)=>{
    const questions = await Question.find();
    res.json(questions)
    
})
export default router