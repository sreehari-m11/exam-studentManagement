import express from 'express';
import { addStudent,updateStudent,deleteStudent } from '../controllers/adminController.js';
import { isAdmin, isLoggedIn } from '../middlewares/authMiddleware.js';


const router = express.Router();

router.post('/add',isLoggedIn,isAdmin,addStudent);
router.put('/edit/:id',isLoggedIn,isAdmin,updateStudent);
router.delete('/delete/:id',isLoggedIn,isAdmin,deleteStudent);


export default router;