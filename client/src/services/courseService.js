import api from './api';

export const courseService = {
  /**
   * Fetch courses with search, multi-filter, sort, and pagination
   */
  getCourses: async (params = {}) => {
    // Clean up empty params
    const cleanParams = {};
    Object.keys(params).forEach((key) => {
      const val = params[key];
      if (val !== undefined && val !== null && val !== '' && val !== 'all') {
        cleanParams[key] = val;
      }
    });

    const response = await api.get('/courses', { params: cleanParams });
    return response.data;
  },

  /**
   * Fetch single course detail by ID
   */
  getCourseById: async (id) => {
    const response = await api.get(`/courses/${id}`);
    return response.data;
  },

  /**
   * Fetch filter metadata (grades, subjects, price ranges)
   */
  getFiltersMeta: async () => {
    const response = await api.get('/courses/meta/filters');
    return response.data;
  }
};
