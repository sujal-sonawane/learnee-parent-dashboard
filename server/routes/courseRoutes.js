import express from 'express';
import { getCourses, getCourseById, getCourseFiltersMeta } from '../controllers/courseController.js';

const router = express.Router();

// Metadata for filter options
router.get('/meta/filters', getCourseFiltersMeta);

// Course search, filter, sort, paginate
router.get('/', getCourses);

// Single course details
router.get('/:id', getCourseById);

export default router;
