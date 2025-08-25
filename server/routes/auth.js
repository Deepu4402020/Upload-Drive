import express from 'express';
import { signup, login, forgotPassword } from '../controllers/authController.js';

const router = express.Router();

// POST /api/auth/signup
router.post('/signup', signup);

// POST /api/auth/login
router.post('/login', login);

// POST /api/auth/forgot
router.post('/forgot', forgotPassword);

export default router;
