import Student from "../models/Student.js";


const addStudent = async(req,res)=>{
    try{
        const {name,email,phone,course,batch,admissionDate,fees} = req.body;

        if(!name||!email||!phone||!course||!batch||!admissionDate||!fees){
            return res.status(401).json({
                message:"All fields must be filled"
            })
        }

        const newStudent = {
            name,
            email,
            phone,
            course,
            batch,
            admissionDate,
            fees
        }

        const student = new Student(newStudent);
        await student.save();
        res.status(201).json({
            message:"Created student successfuly",
            student
        })
    }catch(error){
        res.status(500).json({
            message:`Student creation failed: ${error.message}`
        })
    }
}


const updateStudent = async(req,res)=>{
    try{
        const {id} = req.params;
        const {name,email,phone,course,batch,admissionDate,fees} = req.body;

        if(!name||!email||!phone||!course||!batch||!admissionDate||!fees){
            return res.status(401).json({
                message:"All fields must be filled"
            })
        }
        const newStudent = {
            name,
            email,
            phone,
            course,
            batch,
            admissionDate,
            fees
        }

        await Student.findByIdAndUpdate(id,newStudent,{new:true,runValidators:true})
        res.status(200).json({
            message:"Student data updated successfuly",
            student:newStudent
        })

    }catch(error){
        res.status(500).json({
            message:`Student updation failed ${error.message}`
        })
    }
}

const deleteStudent = async(req,res)=>{
    try{
        const {id} = req.params;

        const student = await Student.findById(id);
        if(!student){
            return res.status(401).json({
                message:"Student not found"
            })
        }

        await Student.findByIdAndDelete(id);

        res.status(200).json({
            message:"Student data deleted successfuly"
        })
        
    }catch(error){
        res.status(500).json({
            message:`Student deletion failed: ${error.message}`
        })
    }
}



export {addStudent,updateStudent,deleteStudent}