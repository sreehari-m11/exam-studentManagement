import jwt, { decode } from 'jsonwebtoken';
import User from '../models/User.js';

const isLoggedIn = (req,res,next)=>{

    try{
        const authHeader = req.headers.authorization;
        if(!authHeader||!authHeader.startsWith('Bearer')){
            return res.status(401).json({
                message:"Token not found, access denied"
            })
        }

        const token = authHeader.split(' ')[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        )

        req.user = decoded
        next();
    }catch(error){
        res.status(500).json({
            message:'Token not found, access denied'
        })
    }
    
}


const isAdmin = async (req,res,next)=>{
    try{
        const id = req.user.id
        const user = await User.findById(id);
        if(user.role!=="admin"){
            return res.status(403).json({
                message:"You are not authorized to perform this action"
            })
        }
        next();
    }catch(error){
        res.status(500).json({
            message:`Access denied! : ${error.message}`
        })
    }
}


export {isLoggedIn,isAdmin}