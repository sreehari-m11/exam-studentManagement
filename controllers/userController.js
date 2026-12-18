import User from "../models/User.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import Student from "../models/Student.js";

const registerUser = async(req,res)=>{
    const {name,email,password,phone,role} = req.body;
    try{
            const existingUser = await User.findOne({email});
            if(existingUser){
                return res.status(401).json({
                    message:"Email is already registered"
                })
            }

            const hashedPassword = await bcrypt.hash(password,10)

            const newUser = {
                name,
                email,
                password:hashedPassword,
                phone,
                role
            }

            const user = new User(newUser);
            await user.save()

            res.status(201).json({
                message:"User craeted successfuly"
            })

    }catch(error){
        res.status(500).json({
            message:`User creation failed: ${error.message}`
        })
    }
    
}

const userLogin = async(req,res)=>{
    try{
        const {email,password} = req.body;

        const user = await User.findOne({email});

        const isMatch = await bcrypt.compare(password,user.password);

        if(!isMatch){
            return res.status(400).json({
                message:`Invalid username or password`
            })
        }

        const token = jwt.sign(
            {
                id:user._id,
                role:user.role
            },
            process.env.JWT_SECRET,
            {expiresIn:process.env.JWT_EXPIRES_IN}
        )

        res.status(200).json({
            message:"Login successful",
            user,
            token
        })

    }catch(error){
        res.status(500).json({
            message:`Login failed ${error.message}`
        })
    }
}

const viewStudents = async(req,res)=>{
    try{

        const students = await Student.find();

        res.status(200).json({
            message:"Students data fetched successfuly",
            students
        })

    }catch(error){
        res.status(500).json({
            message:`Cannot fetch details: ${error.message}`
        })
    }
}


const viewStudentById = async(req,res)=>{
    try{
        const {id} = req.params
        const student = await Student.findById(id);

        res.status(200).json({
            message:"Student data fetched successfuly",
            student
        })

    }catch(error){
        res.status(500).json({
            message:`Cannot fetch details: ${error.message}`
        })
    }
}

const filterStudents = async (req,res)=>{

    try{
        const course = req.query.course || '';
        const batch = req.query.batch || '';
        const name = req.query.name || '';

        const filteredStudents = await Student.find({$and:[{course:course,batch:batch,name:name}]})

        if(filterStudents.length===0){
            return res.status(401).json({
                message:"No results for your search"
            })
        }
        res.status(200).json({
            message:"Filtered students successfuly",
            filteredStudents
        })
    }catch(error){
        res.status(500).json({
            message:`Filtering data failed: ${error.message}`
        })
    }

}

export {registerUser,userLogin,viewStudentById,viewStudents,filterStudents}