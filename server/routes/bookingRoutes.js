import express from 'express';
import { createBooking, getMyBookings } from '../controllers/bookingController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// All booking routes require authentication
router.use(authenticateToken);

router.post('/', createBooking);
router.get('/my', getMyBookings);

export default router;
