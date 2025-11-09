import express from "express"
import { Result } from "../models/resultModel.js";


const router = express.Router()

router.post('/',async(req,res)=>{
    const{username,score} = req.body;
    const result = await Result.create({score,username});
    res.json(result)
})

router.get('/',async(req,res)=>{
   const results = await Result.find().sort({score:-1}).limit(10)
   res.json(results)
})
export default router