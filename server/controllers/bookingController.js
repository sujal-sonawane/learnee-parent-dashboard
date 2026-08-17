import { bookingDb, courseDb } from '../database/db.js';
import { validateBooking } from '../utils/validator.js';

/**
 * POST /api/bookings
 * Enroll child into a course
 */
export function createBooking(req, res, next) {
  try {
    const { courseId, childName, childGrade, notes } = req.body;

    const validation = validateBooking({ courseId, childName, childGrade });
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        error: validation.errors[0],
        errors: validation.errors
      });
    }

    const course = courseDb.findById(courseId);
    if (!course) {
      return res.status(404).json({
        success: false,
        error: `Course #${courseId} not found.`
      });
    }

    const newBooking = bookingDb.create({
      user_id: req.user.id,
      course_id: course.id,
      child_name: childName,
      child_grade: childGrade,
      notes: notes || ''
    });

    return res.status(201).json({
      success: true,
      message: `Successfully booked "${course.title}" for ${childName}!`,
      booking: {
        ...newBooking,
        course
      }
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/bookings/my
 * Get all courses booked by the authenticated parent
 */
export function getMyBookings(req, res, next) {
  try {
    const bookings = bookingDb.findByUserId(req.user.id);
    return res.status(200).json({
      success: true,
      count: bookings.length,
      bookings
    });
  } catch (error) {
    next(error);
  }
}
