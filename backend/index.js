import express, { urlencoded } from 'express';
import dotenv from 'dotenv'
import connectDB from './src/config/db.js';
import paymentRoutes from './src/routes/paymentRoute.js'
import cors from 'cors'
dotenv.config();
connectDB();
const app=express();

app.use(cors({
    origin:process.env.FRONTEND_URL,
    methods:["GET","POST","PUT","DELETE"],
    credentials:true
}));
app.use(express.json());
app.use(urlencoded({extended:true}));

app.use(paymentRoutes);
app.listen(5000,()=>{
    console.log('server is listening on port 5000');
})