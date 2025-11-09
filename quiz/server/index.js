
import cors from 'cors'
import express from 'express'
import dotenv from 'dotenv'
import connectDB from './config/db.js';
import questionRoutes from './routes/questionRoute.js'
import resultRoutes from './routes/resultRoute.js'

dotenv.config();
const app = express();
app.use(express.json())
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
connectDB()

app.use('/api/questions',questionRoutes)
app.use('/api/results',resultRoutes)
app.listen(5000,()=>console.log('app running on server 5000'))