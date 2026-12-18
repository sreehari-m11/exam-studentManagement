import express from 'express';
import { filterStudents, registerUser,userLogin,viewStudentById,viewStudents } from '../controllers/userController.js';
import { isLoggedIn } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/register',registerUser);
router.post('/login',userLogin);

router.get('/students',isLoggedIn,viewStudents);
router.get('/students/:id',isLoggedIn,viewStudentById);

router.get('/filter',isLoggedIn,filterStudents)

export default router;