import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { userDb } from '../database/db.js';
import { validateSignup, validateLogin } from '../utils/validator.js';
import { config } from '../utils/config.js';

const JWT_SECRET = config.JWT_SECRET;
const JWT_EXPIRES_IN = '7d';

/**
 * Generate a signed JWT token
 */
function generateToken(user) {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role
    },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
}

/**
 * POST /api/auth/signup
 */
export async function signup(req, res, next) {
  try {
    const { name, email, password, confirmPassword } = req.body;

    // 1. Validate payload
    const validation = validateSignup({ name, email, password, confirmPassword });
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        error: validation.errors[0],
        errors: validation.errors
      });
    }

    // 2. Check for duplicate email
    const existingUser = userDb.findByEmail(email);
    if (existingUser) {
      return res.status(409).json({
        success: false,
        error: 'An account with this email address already exists. Please log in.'
      });
    }

    // 3. Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 4. Create user in database
    const newUser = userDb.create({
      name,
      email,
      password: hashedPassword,
      role: 'parent'
    });

    // 5. Generate token
    const token = generateToken(newUser);

    // 6. Return response (never include password)
    return res.status(201).json({
      success: true,
      message: 'Account created successfully! Welcome to Learniee.',
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        created_at: newUser.created_at
      }
    });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/auth/login
 */
export async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    // 1. Validate payload
    const validation = validateLogin({ email, password });
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        error: validation.errors[0],
        errors: validation.errors
      });
    }

    // 2. Find user
    const user = userDb.findByEmail(email);
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Invalid email or password. Please try again.'
      });
    }

    // 3. Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        error: 'Invalid email or password. Please try again.'
      });
    }

    // 4. Generate token
    const token = generateToken(user);

    // 5. Return success response
    return res.status(200).json({
      success: true,
      message: 'Logged in successfully.',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        created_at: user.created_at
      }
    });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/auth/logout
 */
export function logout(req, res) {
  // Since JWT is stateless on the server, client clears local token.
  // Backend returns clean acknowledgement.
  return res.status(200).json({
    success: true,
    message: 'Logged out successfully.'
  });
}

/**
 * GET /api/auth/me
 * Returns current authenticated user
 */
export function getMe(req, res) {
  return res.status(200).json({
    success: true,
    user: req.user
  });
}
