import express from 'express';
import { signup, login, logout, getMe } from '../controllers/authController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public auth endpoints
router.post('/signup', signup);
router.post('/login', login);

// Protected auth endpoints
router.post('/logout', authenticateToken, logout);
router.get('/me', authenticateToken, getMe);

export default router;
