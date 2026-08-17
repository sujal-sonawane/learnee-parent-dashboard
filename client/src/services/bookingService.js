import api from './api';

export const bookingService = {
  /**
   * Enroll a child in a course
   */
  createBooking: async ({ courseId, childName, childGrade, notes }) => {
    const response = await api.post('/bookings', {
      courseId,
      childName,
      childGrade,
      notes
    });
    return response.data;
  },

  /**
   * Get all bookings for the logged in parent
   */
  getMyBookings: async () => {
    const response = await api.get('/bookings/my');
    return response.data;
  }
};
