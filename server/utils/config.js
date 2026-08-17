import dotenv from 'dotenv';

// Load environment variables immediately
dotenv.config();

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.trim() === '') {
  throw new Error(
    'FATAL CONFIGURATION ERROR: The JWT_SECRET environment variable is required but was not provided. Please define JWT_SECRET in server/.env (see server/.env.example).'
  );
}

export const config = {
  PORT: process.env.PORT || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  JWT_SECRET: process.env.JWT_SECRET.trim(),
  CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:5173'
};