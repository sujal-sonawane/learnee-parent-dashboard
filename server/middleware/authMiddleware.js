import jwt from 'jsonwebtoken';
import { userDb } from '../database/db.js';
import { config } from '../utils/config.js';

export function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;

  if (!token) {
    return res.status(401).json({
      success: false,
      error: 'Authentication token required. Please log in.'
    });
  }

  const jwtSecret = config.JWT_SECRET;

  jwt.verify(token, jwtSecret, (err, decoded) => {
    if (err) {
      if (err.name === 'TokenExpiredError') {
        return res.status(401).json({
          success: false,
          error: 'Your session has expired. Please log in again.'
        });
      }
      return res.status(403).json({
        success: false,
        error: 'Invalid authentication token. Access forbidden.'
      });
    }

    // Retrieve fresh user record from database
    const user = userDb.findById(decoded.id);
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'User account no longer exists.'
      });
    }

    // Attach user without password
    req.user = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      created_at: user.created_at
    };

    next();
  });
}
