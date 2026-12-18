import express from 'express';
import 'dotenv/config';
import connectDB from './config/db.js';
import userRoutes from './routes/userRoutes.js'
import adminRoutes from './routes/adminRoutes.js'


const app = express()

app.use(express.json());
app.use(express.urlencoded({extended:true}));

connectDB();

app.use('/user',userRoutes);
app.use('/admin',adminRoutes);


app.listen(process.env.PORT,()=>{
    console.log(`Server is runnin on http://localhost:${process.env.PORT}`);
})