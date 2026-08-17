import dotenv from 'dotenv';
import app from './app.js';
import { courseDb } from './database/db.js';
import { seedDatabase } from './database/seed.js';

// Load environment variables
dotenv.config();

const PORT = process.env.PORT || 5000;

// Auto-seed if empty
const existingCourses = courseDb.findAll();
if (existingCourses.length === 0) {
  console.log('Database empty on startup. Initializing seeds...');
  await seedDatabase();
}

app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🚀 Learniee API Server is running on http://localhost:${PORT}`);
  console.log(`📚 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`🎓 Courses API:  http://localhost:${PORT}/api/courses`);
  console.log(`🔐 Auth API:     http://localhost:${PORT}/api/auth`);
  console.log(`=======================================================`);
});
