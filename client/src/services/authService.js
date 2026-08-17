import api from './api';

export const authService = {
  /**
   * Register a new parent user
   */
  signup: async ({ name, email, password, confirmPassword }) => {
    const response = await api.post('/auth/signup', {
      name,
      email,
      password,
      confirmPassword
    });
    return response.data;
  },

  /**
   * Authenticate parent with credentials
   */
  login: async ({ email, password }) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  /**
   * Log out parent session
   */
  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch (e) {
      // Best-effort logout on server
    }
  },

  /**
   * Fetch authenticated parent's profile using JWT
   */
  getMe: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  }
};
